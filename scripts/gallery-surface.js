const vertexSource = `#version 300 es
layout(location = 0) in vec2 point;
layout(location = 1) in vec2 uv;
layout(location = 2) in float light;
uniform vec2 viewport;
out vec2 texcoord;
out vec2 screen;
out float brightness;

void main() {
  texcoord = uv;
  screen = point;
  brightness = light;
  gl_Position = vec4(point / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`;

const fragmentSource = `#version 300 es
precision highp float;
uniform sampler2D poster;
uniform sampler2D film;
uniform float mixAmount;
uniform vec2 size;
uniform vec3 lens;
in vec2 texcoord;
in vec2 screen;
in float brightness;
out vec4 color;

void main() {
  // A soft edge in device pixels, independent of the slope of the ribbon.
  float radius = size.x * .023;
  vec2 edge = abs(texcoord - .5) * size - .5 * size + radius;
  float distanceToEdge = length(max(edge, 0.)) + min(max(edge.x, edge.y), 0.) - radius;
  float aa = max(fwidth(distanceToEdge), .45);
  float mask = 1. - smoothstep(-1.25 * aa, 0., distanceToEdge);
  vec2 delta = (screen - lens.xy) / size;
  vec2 radial = delta * vec2(1., .5625);
  float r = dot(radial, radial);
  float swell = exp(-r * 54.);
  float rim = exp(-r * 142.);
  vec2 sampleAt = texcoord - delta * (1.72 * rim - .58 * swell) * lens.z;
  vec3 pixel = mixAmount == 1. ? texture(film, sampleAt).rgb : texture(poster, sampleAt).rgb;
  if (mixAmount > 0. && mixAmount < 1.) pixel = mix(pixel, texture(film, sampleAt).rgb, mixAmount);
  float gloss = (rim - swell * .75 - radial.y * swell * 2.) * lens.z;
  float fade = 1. - .27 * smoothstep(.72, 1., texcoord.y);
  pixel = pixel * (brightness + gloss) * fade + .11 * max(gloss, 0.);
  float edgeLight = smoothstep(-2. * aa, -.5 * aa, distanceToEdge);
  pixel += (1. - pixel) * edgeLight * (.105 - .05 * texcoord.y);
  color = vec4(pixel * mask, mask);
}`;

function makeProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function sourceTexture(gl, element, requestDraw) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([18, 19, 19, 255]));
  let dirty = true;
  function refresh() {
    dirty = true;
    requestDraw();
  }
  if (element instanceof HTMLVideoElement) {
    element.addEventListener("loadeddata", refresh);
    element.addEventListener("seeked", refresh);
    if (element.requestVideoFrameCallback) {
      function nextFrame() {
        refresh();
        element.requestVideoFrameCallback(nextFrame);
      }
      element.requestVideoFrameCallback(nextFrame);
    }
  } else {
    element.addEventListener("artready", refresh);
    element.addEventListener("load", refresh);
  }
  function bind(unit) {
    gl.activeTexture(unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    if (!dirty) return;
    if (element instanceof HTMLVideoElement && element.readyState < 2) return;
    if (element instanceof HTMLImageElement && !element.naturalWidth) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, element);
    dirty = false;
  }
  return { bind, refresh };
}

// The stage shares one context. A paused film or a still poster stays resident on the GPU.
export function createGallerySurface(track, chapters, requestDraw) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false });
  if (!gl) return null;
  const program = makeProgram(gl);
  if (!program) return null;
  gl.useProgram(program);
  const uniform = name => gl.getUniformLocation(program, name);
  const viewport = uniform("viewport");
  const size = uniform("size");
  const lens = uniform("lens");
  const mix = uniform("mixAmount");
  gl.uniform1i(uniform("poster"), 0);
  gl.uniform1i(uniform("film"), 1);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 8);
  gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 20, 16);

  const textures = chapters.map(({ poster, video }) => ({
    poster: sourceTexture(gl, poster, requestDraw),
    film: video && sourceTexture(gl, video, requestDraw),
  }));
  function resize(width, height, cardWidth, cardHeight) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2, 2560 / width);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(viewport, width, height);
    gl.uniform2f(size, cardWidth, cardHeight);
  }
  function begin(pointer) {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform3f(lens, pointer.x, pointer.y, pointer.strength);
  }
  function draw(index, vertices, amount) {
    const { poster, film } = textures[index];
    poster.bind(gl.TEXTURE0);
    (amount > 0 && film ? film : poster).bind(gl.TEXTURE1);
    gl.uniform1f(mix, amount);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STREAM_DRAW);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 5);
  }
  canvas.className = "gallery-ribbon";
  canvas.setAttribute("aria-hidden", "true");
  track.prepend(canvas);
  track.classList.add("is-curved");
  canvas.addEventListener("webglcontextlost", () => {
    track.classList.remove("is-curved");
    canvas.remove();
    requestDraw();
  });
  return { resize, begin, draw, textures, available: () => !gl.isContextLost() };
}
