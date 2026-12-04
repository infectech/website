// Interactive mirror-chrome Infectech mark. Plain WebGL, no dependencies.
// The studio() reflection function mirrors the one in build_mirror.py.
import { VERTICES, INDICES } from "./geometry.js";

const VERTEX = `
attribute vec3 position;
attribute vec3 normal;
uniform mat4 projection;
uniform mat3 rotation;
uniform float distance_;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec3 p = rotation * position;
  vNormal = rotation * normal;
  vView = p - vec3(0.0, 0.0, distance_);
  gl_Position = projection * vec4(vView, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec3 vNormal;
varying vec3 vView;

float strip(float az, float el, float centre, float halfWidth, float soft, float power) {
  float d = abs(mod(az - centre + 180.0, 360.0) - 180.0);
  return power * (1.0 - smoothstep(halfWidth - soft, halfWidth + soft, d))
    * smoothstep(-62.0, -30.0, el) * (1.0 - smoothstep(48.0, 75.0, el));
}

float studio(vec3 r) {
  float el = degrees(asin(clamp(r.y, -1.0, 1.0)));
  float az = degrees(atan(r.x, r.z)) + el * 0.30;
  az = mod(az + 180.0, 360.0) - 180.0;
  float v = 0.012 + 0.10 * smoothstep(-0.2, 0.9, r.y);
  v += strip(az, el, -37.0, 6.5, 1.6, 3.0) + strip(az, el, -24.0, 1.3, 0.8, 1.6) + strip(az, el, 7.0, 2.4, 1.2, 2.2);
  v += strip(az, el, 24.0, 8.0, 7.0, 0.55) + strip(az, el, 41.0, 2.0, 1.0, 2.8) + strip(az, el, 66.0, 15.0, 12.0, 0.45);
  v += strip(az, el, -72.0, 14.0, 5.0, 0.58) + strip(az, el, 104.0, 9.0, 3.0, 2.4) + strip(az, el, -128.0, 13.0, 4.0, 0.62);
  v += strip(az, el, 152.0, 4.0, 2.0, 2.6) + strip(az, el, 180.0, 22.0, 18.0, 0.7);
  float a = (el - 17.0) / 2.6, b = (el + 5.0) / 3.0, c = (el + 28.0) / 11.0;
  v += 1.9 * exp(-a * a) + 0.45 * exp(-b * b) + 0.28 * exp(-c * c) + 2.4 * smoothstep(0.80, 0.97, r.y);
  return v;
}

vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 view = normalize(vView);
  vec3 r = reflect(view, n);
  float facing = clamp(dot(n, -view), 0.0, 1.0);
  vec3 tint = mix(vec3(0.92, 0.93, 0.95), vec3(1.0), pow(1.0 - facing, 5.0));
  vec3 light = studio(r) * vec3(1.0, 1.0, 1.025);
  gl_FragColor = vec4(toSRGB(light * tint), 1.0);
}`;

const FOV = (19 * Math.PI) / 180;
const DEFAULT_PITCH = 6;

function decode(base64) {
  const text = atob(base64);
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
  return bytes.buffer;
}

export function createInfectechLogo(canvas, options = {}) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const settings = { autoRotate: !reduced, speed: 36, interactive: true, startAngle: 24, ...options };
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const vertices = new Float32Array(decode(VERTICES));
  const indices = new Uint16Array(decode(INDICES));
  let program, vertexBuffer, indexBuffer, uniforms;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "shader failed to compile");
    }
    return shader;
  }

  function setup() {
    program = gl.createProgram();
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "program failed to link");
    }
    gl.useProgram(program);
    vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    ["position", "normal"].forEach((name, i) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, i * 12);
    });
    indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    uniforms = {
      projection: gl.getUniformLocation(program, "projection"),
      rotation: gl.getUniformLocation(program, "rotation"),
      distance: gl.getUniformLocation(program, "distance_"),
    };
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
  }

  let yaw = settings.startAngle;
  let pitch = DEFAULT_PITCH;
  let spin = 0; // degrees per second left over from a drag
  let dragging = false;
  let lastX = 0, lastY = 0, lastMove = 0, releasedAt = -1e9;
  let frame = 0, previous = 0;
  let onScreen = true, lost = false, destroyed = false;

  function draw() {
    if (lost || destroyed) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    const aspect = width / height;
    const distance = Math.max(1.28, 0.7 / aspect) / Math.tan(FOV / 2);
    const f = 1 / Math.tan(FOV / 2), near = 0.1, far = 60;
    const projection = new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) / (near - far), -1,
      0, 0, (2 * far * near) / (near - far), 0,
    ]);
    const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    // Rx(pitch) * Ry(yaw), column major
    const rotation = new Float32Array([ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]);
    gl.uniformMatrix4fv(uniforms.projection, false, projection);
    gl.uniformMatrix3fv(uniforms.rotation, false, rotation);
    gl.uniform1f(uniforms.distance, distance);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  }

  function step(time) {
    frame = 0;
    const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
    previous = time;
    if (!dragging) {
      yaw += spin * dt;
      spin *= Math.exp(-2.6 * dt);
      const idle = time - releasedAt > 1200;
      if (settings.autoRotate && idle) {
        yaw += settings.speed * dt;
        pitch += (DEFAULT_PITCH - pitch) * Math.min(1, 1.8 * dt);
      }
    }
    yaw %= 360;
    draw();
    if (dragging || settings.autoRotate || Math.abs(spin) > 0.5) schedule();
  }

  function schedule() {
    if (!frame && onScreen && !document.hidden && !lost && !destroyed) frame = requestAnimationFrame(step);
  }

  function wake() {
    previous = 0;
    schedule();
  }

  const listeners = [];
  function listen(target, type, handler) {
    target.addEventListener(type, handler);
    listeners.push(() => target.removeEventListener(type, handler));
  }

  if (settings.interactive) {
    canvas.style.touchAction = "pan-y"; // vertical swipes still scroll the page
    canvas.style.cursor = "grab";
    listen(canvas, "pointerdown", (e) => {
      dragging = true;
      spin = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMove = e.timeStamp;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
      wake();
    });
    listen(canvas, "pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      const dt = Math.max((e.timeStamp - lastMove) / 1000, 0.008);
      yaw += dx * 0.45;
      pitch = Math.max(-55, Math.min(55, pitch + dy * 0.3));
      spin = Math.max(-540, Math.min(540, (dx * 0.45) / dt));
      lastX = e.clientX;
      lastY = e.clientY;
      lastMove = e.timeStamp;
    });
    const release = (e) => {
      if (!dragging) return;
      dragging = false;
      if (e.timeStamp - lastMove > 90) spin = 0;
      releasedAt = performance.now();
      canvas.style.cursor = "grab";
      schedule();
    };
    listen(canvas, "pointerup", release);
    listen(canvas, "pointercancel", release);
    listen(canvas, "keydown", (e) => {
      const turn = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
      if (!turn) return;
      e.preventDefault();
      yaw += turn[0];
      pitch = Math.max(-55, Math.min(55, pitch + turn[1]));
      releasedAt = performance.now();
      draw();
      schedule();
    });
  }

  listen(document, "visibilitychange", wake);
  listen(canvas, "webglcontextlost", (e) => {
    e.preventDefault();
    lost = true;
    cancelAnimationFrame(frame);
    frame = 0;
  });
  listen(canvas, "webglcontextrestored", () => {
    lost = false;
    setup();
    draw();
    wake();
  });

  const resize = window.ResizeObserver ? new ResizeObserver(() => { draw(); }) : null;
  if (resize) resize.observe(canvas);
  const visibility = window.IntersectionObserver
    ? new IntersectionObserver((entries) => {
        onScreen = entries[entries.length - 1].isIntersecting;
        if (onScreen) wake();
        else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      })
    : null;
  if (visibility) visibility.observe(canvas);

  try {
    setup();
  } catch (error) {
    console.warn("InfectechLogo:", error);
    return null;
  }
  draw();
  schedule();

  return {
    setAutoRotate(value) {
      settings.autoRotate = value;
      wake();
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      listeners.forEach((off) => off());
      if (resize) resize.disconnect();
      if (visibility) visibility.disconnect();
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteProgram(program);
    },
  };
}
