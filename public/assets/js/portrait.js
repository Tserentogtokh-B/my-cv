/* ==========================================================================
   DitherPortrait — the hero photo drawn as 1-bit ordered (Bayer 8×8) dither
   in WebGL, with a lens that shows the real photo around the pointer.

   - Renders on demand: a frame is drawn only while something moves.
   - Falls back to the plain <img> if WebGL or the image is unavailable.
   - Public state (cell, reveal, lens) can be tweened from outside;
     call render() after changing it.
   ========================================================================== */
(function () {
  'use strict';

  var VERT = [
    'attribute vec2 aPos;',
    'void main() { gl_Position = vec4(aPos, 0.0, 1.0); }'
  ].join('\n');

  var FRAG = [
    'precision mediump float;',
    'uniform sampler2D uTex;',
    'uniform vec2  uRes;',      // canvas size, device px
    'uniform vec2  uImg;',      // image size, px
    'uniform vec2  uMouse;',    // lens centre, device px, origin bottom-left
    'uniform float uRadius;',   // lens radius, device px
    'uniform float uLens;',     // 0..1 lens strength
    'uniform float uCell;',     // dither cell size, device px
    'uniform float uReveal;',   // 0..1 whole photo
    'uniform vec3  uInk;',
    'uniform vec3  uPaper;',

    // Bayer matrix without bit operations (GLSL ES 1.0): recursive 2×2 → 8×8
    'float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }',
    'float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }',
    'float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }',

    // Fit the photo to the canvas width, anchor it to the bottom and zoom in slightly
    // (head and shoulders in the capsule). Above the photo the clamped top row,
    // which is the photo's own white backdrop, fills the space.
    'const float ZOOM = 1.12;',
    'vec2 cover(vec2 uv) {',
    '  float rc = uRes.x / uRes.y, ri = uImg.x / uImg.y;',
    '  return vec2((uv.x - 0.5) / ZOOM + 0.5, uv.y * ri / rc / ZOOM);',
    '}',

    'void main() {',
    '  vec2 frag = gl_FragCoord.xy;',
    '  vec2 cell = floor(frag / uCell);',
    '  vec3 src  = texture2D(uTex, cover((cell + 0.5) * uCell / uRes)).rgb;',
    '  float l   = dot(src, vec3(0.299, 0.587, 0.114));',
    '  l = pow(clamp((l - 0.08) / 0.82, 0.0, 1.0), 1.7);',             // white backdrop stays clean, skin keeps its shading
    '  vec3 dith = mix(uInk, uPaper, step(bayer8(cell), l));',
    '  vec3 photo = texture2D(uTex, cover(frag / uRes)).rgb;',
    '  float d    = distance(frag, uMouse);',
    '  float lens = uLens * (1.0 - smoothstep(uRadius * 0.62, uRadius, d));',
    '  float ring = uLens * (1.0 - smoothstep(0.0, 1.6, abs(d - uRadius)));',
    '  vec3 col = mix(dith, photo, max(lens, uReveal));',
    '  col = mix(col, uInk, ring * 0.55);',
    '  gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');

  function hexToRgb(hex) {
    var n = parseInt(hex.replace('#', ''), 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }

  function DitherPortrait(figure, opts) {
    opts = opts || {};
    this.figure = figure;
    this.img = figure.querySelector('img');
    this.canvas = figure.querySelector('canvas');
    this.cellCss = opts.cell || 3;         // final dither cell, CSS px
    this.radiusCss = opts.radius || 74;    // lens radius, CSS px
    this.ink = hexToRgb(opts.ink || '#1b1b19');
    this.paper = hexToRgb(opts.paper || '#ffffff');

    // Tweenable state
    this.cell = this.cellCss;   // CSS px
    this.reveal = 0;
    this._revealTo = 0;   // where reveal is heading (tap toggles it on touch screens)
    this.lens = 0;

    this._mouse = { x: -999, y: -999 };    // CSS px within the canvas, origin top-left
    this._target = { x: -999, y: -999 };
    this._raf = 0;
    this._ok = false;
  }

  DitherPortrait.prototype.init = function () {
    var self = this;
    var gl = this.canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
    if (!gl) return Promise.resolve(false);
    this.gl = gl;

    var prog = this._program(VERT, FRAG);
    if (!prog) return Promise.resolve(false);
    this.prog = prog;
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.u = {};
    ['uTex', 'uRes', 'uImg', 'uMouse', 'uRadius', 'uLens', 'uCell', 'uReveal', 'uInk', 'uPaper'].forEach(function (n) {
      self.u[n] = gl.getUniformLocation(prog, n);
    });

    return this._loadTexture().then(function (ok) {
      if (!ok) return false;
      self._ok = true;
      self._resize();
      self._bind();
      self.render();
      self.figure.classList.add('gl-ready');
      return true;
    });
  };

  DitherPortrait.prototype._program = function (vs, fs) {
    var gl = this.gl;
    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var v = compile(gl.VERTEX_SHADER, vs), f = compile(gl.FRAGMENT_SHADER, fs);
    if (!v || !f) return null;
    var p = gl.createProgram();
    gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(p)); return null; }
    return p;
  };

  DitherPortrait.prototype._loadTexture = function () {
    var self = this, gl = this.gl, img = this.img;
    var ready = img.complete && img.naturalWidth ? Promise.resolve() : new Promise(function (res, rej) {
      img.addEventListener('load', res, { once: true });
      img.addEventListener('error', rej, { once: true });
    });
    return ready.then(function () {
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      // 480×480 is not a power of two: clamp and no mipmaps
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(self.u.uTex, 0);
      gl.uniform2f(self.u.uImg, img.naturalWidth, img.naturalHeight);
      gl.uniform3fv(self.u.uInk, self.ink);
      gl.uniform3fv(self.u.uPaper, self.paper);
      return true;
    }).catch(function () { return false; });
  };

  DitherPortrait.prototype._resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = this.canvas.getBoundingClientRect();
    this.dpr = dpr;
    this.w = r.width; this.h = r.height;
    this.canvas.width = Math.max(1, Math.round(r.width * dpr));
    this.canvas.height = Math.max(1, Math.round(r.height * dpr));
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  };

  DitherPortrait.prototype._bind = function () {
    var self = this, c = this.canvas, down = null;

    function setTarget(e) {
      var r = c.getBoundingClientRect();
      self._target.x = e.clientX - r.left;
      self._target.y = e.clientY - r.top;
    }
    function show(e) {
      setTarget(e);
      if (self._mouse.x < -900) { self._mouse.x = self._target.x; self._mouse.y = self._target.y; }
      self._fadeLens(1);
    }

    c.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(e); });
    c.addEventListener('pointermove', function (e) { setTarget(e); if (self.lens > 0) self._loop(); });
    c.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') self._fadeLens(0); });
    // Touch / pen: a tap shows the whole photo in colour and keeps it; another tap brings the dither back.
    // A swipe is a scroll (the browser cancels the pointer), so it never toggles anything.
    c.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') down = { x: e.clientX, y: e.clientY, t: Date.now() };
    });
    c.addEventListener('pointerup', function (e) {
      if (e.pointerType === 'mouse' || !down) return;
      var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y);
      if (moved < 12 && Date.now() - down.t < 600) self.setReveal(self._revealTo ? 0 : 1);
      down = null;
    });
    c.addEventListener('pointercancel', function () { down = null; });
    // Back to the dither once the photo has scrolled away.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting && self._revealTo) self.setReveal(0);
      }).observe(c);
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () { self._resize(); self.render(); }).observe(c);
    }
    c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.figure.classList.remove('gl-ready'); self._ok = false; });
  };

  DitherPortrait.prototype._fadeLens = function (to) {
    var self = this;
    if (window.gsap) {
      gsap.to(this, { lens: to, duration: to ? 0.45 : 0.35, ease: to ? 'expo.out' : 'power2.in', overwrite: 'auto', onUpdate: function () { self._loop(); } });
    } else {
      this.lens = to; this._loop();
    }
  };

  // Show the full colour photo (1) or the dither (0).
  DitherPortrait.prototype.setReveal = function (to) {
    var self = this;
    this._revealTo = to;
    if (window.gsap) {
      gsap.to(this, { reveal: to, duration: to ? 0.5 : 0.4, ease: 'power2.inOut', overwrite: 'auto', onUpdate: function () { self.render(); } });
    } else {
      this.reveal = to; this.render();
    }
  };

  // Ease the lens toward the pointer; stop drawing once it has settled.
  DitherPortrait.prototype._loop = function () {
    if (this._raf || !this._ok) return;
    var self = this;
    var tick = function () {
      self._raf = 0;
      var dx = self._target.x - self._mouse.x, dy = self._target.y - self._mouse.y;
      self._mouse.x += dx * 0.22;
      self._mouse.y += dy * 0.22;
      self.render();
      if (Math.abs(dx) + Math.abs(dy) > 0.3) self._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  };

  DitherPortrait.prototype.render = function () {
    if (!this._ok) return;
    var gl = this.gl, d = this.dpr;
    gl.uniform2f(this.u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform2f(this.u.uMouse, this._mouse.x * d, (this.h - this._mouse.y) * d);
    gl.uniform1f(this.u.uRadius, this.radiusCss * d);
    gl.uniform1f(this.u.uLens, this.lens);
    gl.uniform1f(this.u.uCell, Math.max(1, Math.round(this.cell * d)));
    gl.uniform1f(this.u.uReveal, this.reveal);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  window.DitherPortrait = DitherPortrait;
})();
