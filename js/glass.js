// Sage's backdrop and glass: the mesh gradient behind a page, and Material Glass for the controls
// that float over it. Shared by the ayoo.by theme, which bundles it, and quickname, which serves
// it as a module.
//
// The shader, the renderer, the capture and the springs are ported from Material Glass
// (github.com/Rahkeen/MaterialGlass, MIT, Copyright (c) 2026 Rikin Marfatia): js/LICENSE-glass.txt.
//
// Both parts are enhancements. With no script the canvas keeps the static gradient its CSS paints.
// With no WebGL, or when the reader asks for less transparency or more contrast, the CSS draws each
// piece as a tinted pane and presses it with :active.
//
// Markup: a [data-glass] element is one surface; every [data-piece] in it is a shape. CSS lays the
// pieces out and says how each one looks (--tint, --alpha, --pressed, --bevel, --extrusion and the
// border radius); this file reads that, draws it, and springs between states.
//   data-connected   on the surface: its pieces are neighbours and give way to a press.
//   data-from="id"   on a piece: it is hidden until it has data-out, and beads out of that piece.

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const lerp = (a, b, t) => a + (b - a) * t;

// ---- Mesh gradient -------------------------------------------------------
// One Stripe-style WebGL gradient on canvas[data-sage-mesh]. The library reads
// --gradient-color-1..4 off the canvas once, so a theme change rebuilds it on a fresh canvas.
// Reduced motion skips it and leaves the static gradient.
let onMesh = null;

export const mesh = (Gradient, canvas = document.querySelector("[data-sage-mesh]")) => {
	if (!canvas || !Gradient || reduced()) return;
	if (!canvas.id) canvas.id = "sage-mesh";
	const root = document.documentElement;
	let grad = null, mode = null;
	const start = () => {
		if (grad && root.dataset.theme === mode) return;
		mode = root.dataset.theme;
		if (grad) {
			// Stop the loop, drop the resize listener and free the GPU context before replacing the canvas.
			try {
				grad.pause();
				grad.disconnect();
				grad.minigl?.gl?.getExtension("WEBGL_lose_context")?.loseContext();
			} catch (_) {}
			const fresh = canvas.cloneNode(false);
			canvas.replaceWith(fresh);
			canvas = fresh;
		}
		grad = new Gradient();
		// The library clears its drawing buffer after each frame and skips every other one, so the
		// glass has to take its copy straight after a frame that did draw.
		const { animate } = grad, own = grad, el = canvas;
		grad.animate = (time) => {
			const skipped = own.shouldSkipFrame(time);
			animate(time);
			if (!skipped && own === grad) onMesh?.(el);
		};
		grad.initGradient("#" + canvas.id);
	};
	start();
	new MutationObserver(start).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
};

// ---- Springs -------------------------------------------------------------
const running = new Set(), passes = new Set();
let frame = 0, last = 0;
const loop = (now) => {
	frame = 0;
	const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60;
	last = now;
	for (const a of [...running]) a.step(dt);
	const due = [...passes];
	passes.clear();
	for (const s of due) s.draw();
	if (running.size || passes.size) request();
	else last = 0;
};
const request = () => { frame ||= requestAnimationFrame(loop); };

// One number on a spring: damping ratio, then stiffness. Retargeting keeps its velocity.
export class Anim {
	velocity = 0;
	constructor(value, owner) {
		this.value = this.target = value;
		this.owner = owner;
	}
	to(target, spec) {
		this.target = target;
		this.spec = spec;
		if (reduced()) return this.finish();
		if (target === this.value && !this.velocity) return;
		running.add(this);
		request();
	}
	finish() {
		running.delete(this);
		this.value = this.target;
		this.velocity = 0;
		this.owner.dirty();
		this.onstep?.();
	}
	step(dt) {
		const [damping, stiffness] = this.spec;
		const w = Math.sqrt(stiffness), x = this.value - this.target, v = this.velocity;
		let nx, nv;
		if (damping >= 1) {
			const b = v + w * x, decay = Math.exp(-w * dt);
			nx = (x + b * dt) * decay;
			nv = nx * -w + b * decay;
		} else {
			const wd = w * Math.sqrt(1 - damping * damping), s = (damping * w * x + v) / wd;
			const decay = Math.exp(-damping * w * dt), cos = Math.cos(wd * dt), sin = Math.sin(wd * dt);
			nx = decay * (x * cos + s * sin);
			nv = nx * -w * damping + decay * (-wd * x * sin + wd * s * cos);
		}
		if (Math.abs(nx) < 0.0005 && Math.abs(nv) < 0.005) return this.finish();
		this.value = this.target + nx;
		this.velocity = nv;
		this.owner.dirty();
		this.onstep?.();
	}
}

// How presses trade space along a line: a pressed piece grows, its neighbours give that up behind
// it, and until they do the growth comes out of the gap. The total never changes.
export const trade = (press, shove, growth) => {
	const n = press.length;
	const share = growth.map((g, i) => g / ((i > 0) + (i < n - 1) || 1));
	return {
		sizes: press.map((p, i) => n === 1 ? 0 : p * growth[i] - (i > 0 ? shove[i - 1] * share[i - 1] : 0) - (i < n - 1 ? shove[i + 1] * share[i + 1] : 0)),
		gaps: press.slice(1).map((p, i) => -(press[i] - shove[i]) * share[i] - (p - shove[i + 1]) * share[i + 1]),
	};
};

// ---- Shader --------------------------------------------------------------
const MAX = 8;
const VERTEX = `
attribute vec2 a;
varying vec2 uv;
void main() {
	uv = a * 0.5 + 0.5;
	gl_Position = vec4(a, 0.0, 1.0);
}`;
const BLUR = `
precision highp float;
varying vec2 uv;
uniform sampler2D image;
uniform vec2 stepUv;
uniform float sigma;
void main() {
	vec4 sum = texture2D(image, uv);
	float total = 1.0;
	for (int i = 1; i <= 12; i++) {
		float x = float(i);
		if (x > sigma * 3.0) break;
		float w = exp(-0.5 * x * x / (sigma * sigma));
		sum += (texture2D(image, uv + stepUv * x) + texture2D(image, uv - stepUv * x)) * w;
		total += 2.0 * w;
	}
	gl_FragColor = sum / total;
}`;
const GLASS = `
precision highp float;
uniform sampler2D background;
uniform vec2 sceneSize;
uniform vec2 origin;
uniform float bufferTop;
uniform float pxScale;
uniform int count;
uniform vec2 centers[${MAX}];
uniform vec2 halfSizes[${MAX}];
uniform vec4 cornerRadii[${MAX}];
uniform vec4 tints[${MAX}];
uniform float mergeRadii[${MAX}];
uniform float extrusion;
uniform float bevelWidth;
uniform float strength;
uniform float aberration;
uniform float lightAngle;
uniform float fresnelPower;
uniform float rimSharpness;
uniform float rimStrength;
uniform float rimFloor;
uniform float ior;
const float eps = 2.0;

vec3 behind(vec2 point) {
	return texture2D(background, clamp(point / sceneSize, 0.0, 1.0)).rgb;
}
float sdRoundedRect(vec2 p, vec2 halfSize, vec4 radii) {
	vec2 side = p.x > 0.0 ? radii.yz : radii.xw;
	float cornerRadius = p.y > 0.0 ? side.y : side.x;
	cornerRadius = clamp(cornerRadius, 0.0, min(halfSize.x, halfSize.y));
	vec2 q = abs(p) - halfSize + cornerRadius;
	return -(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - cornerRadius);
}
float smoothUnion(float a, float b, float k) {
	if (k <= 0.0) return max(a, b);
	float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
	return mix(b, a, h) + k * h * (1.0 - h);
}
float sceneSDF(vec2 point, out vec4 tint) {
	float d = -1.0e5;
	float nearest = -1.0e5;
	float nearestMerge = 0.0;
	tint = vec4(0.0);
	for (int i = 0; i < ${MAX}; i++) {
		if (i >= count) break;
		float di = sdRoundedRect(point - centers[i], halfSizes[i], cornerRadii[i]);
		float merge = mergeRadii[i];
		float k = max(merge, nearestMerge);
		float h = k <= 0.0 ? (d > di ? 1.0 : 0.0) : clamp(0.5 + 0.5 * (d - di) / k, 0.0, 1.0);
		tint = mix(tints[i], tint, h);
		d = smoothUnion(d, di, k);
		if (di > nearest) {
			nearest = di;
			nearestMerge = merge;
		}
	}
	return d;
}
float sceneHeight(vec2 point) {
	vec4 tint;
	float t = clamp(sceneSDF(point, tint) / bevelWidth, 0.0, 1.0);
	return extrusion * sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
vec3 sceneNormal(vec2 point) {
	float hL = sceneHeight(point - vec2(eps, 0.0));
	float hR = sceneHeight(point + vec2(eps, 0.0));
	float hD = sceneHeight(point - vec2(0.0, eps));
	float hU = sceneHeight(point + vec2(0.0, eps));
	return normalize(vec3(hL - hR, hD - hU, 2.0 * eps));
}
void main() {
	vec2 point = vec2(gl_FragCoord.x, bufferTop - gl_FragCoord.y) * pxScale + origin;
	vec4 tint;
	float d = sceneSDF(point, tint);
	float aa = max(1.0, pxScale * 0.75);
	float mask = smoothstep(-aa, aa, d);
	if (mask <= 0.0) {
		gl_FragColor = vec4(0.0);
		return;
	}
	if (d > bevelWidth + eps) {
		gl_FragColor = vec4(mix(behind(point), tint.rgb, tint.a), 1.0);
		return;
	}
	vec3 n = sceneNormal(point);
	vec3 viewDir = vec3(0.0, 0.0, 1.0);
	vec3 refracted = refract(viewDir, n, 1.0 / ior);
	vec2 offset = refracted.xy * strength;
	vec2 abOffset = refracted.xy * aberration;
	vec3 seen = vec3(behind(point + offset + abOffset).r, behind(point + offset).g, behind(point + offset - abOffset).b);
	vec3 tinted = mix(seen, tint.rgb, tint.a);
	float fresnel = pow(1.0 - dot(n, viewDir), fresnelPower);
	vec2 lightDir = vec2(cos(lightAngle), sin(lightAngle));
	vec2 rimDir = normalize(n.xy + vec2(1e-5, 0.0));
	float directional = pow(abs(dot(rimDir, lightDir)), rimSharpness);
	float rim = fresnel * (rimFloor + (1.0 - rimFloor) * directional) * rimStrength;
	gl_FragColor = vec4(clamp(tinted + vec3(rim), 0.0, 1.0), 1.0) * mask;
}`;

// ---- Renderer ------------------------------------------------------------
// One WebGL context for the page. Surfaces copy its pixels into their own 2D canvas, so what is on
// screen survives when the browser takes the context away; the next draw makes a new one.
const renderer = {
	gl: null,
	failed: false,
	ready() {
		if (this.failed) return false;
		if (this.gl && !this.gl.isContextLost()) return true;
		const gl = document.createElement("canvas").getContext("webgl", { antialias: false, depth: false, stencil: false });
		if (!gl) return !(this.failed = true);
		const build = (fragment) => {
			const program = gl.createProgram(), at = {};
			for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
				const shader = gl.createShader(type);
				gl.shaderSource(shader, text);
				gl.compileShader(shader);
				gl.attachShader(program, shader);
			}
			gl.bindAttribLocation(program, 0, "a");
			gl.linkProgram(program);
			if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Glass shader: " + gl.getProgramInfoLog(program));
			for (let i = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) {
				const name = gl.getActiveUniform(program, i).name.replace("[0]", "");
				at[name] = gl.getUniformLocation(program, name);
			}
			return { program, at };
		};
		try {
			this.glass = build(GLASS);
			this.blur = build(BLUR);
		} catch (error) {
			console.warn(error);
			return !(this.failed = true);
		}
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		const texture = () => {
			const tex = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, tex);
			for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
			for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
			return tex;
		};
		this.source = texture();
		this.targets = [0, 1].map(() => ({ tex: texture(), fbo: gl.createFramebuffer() }));
		this.gl = gl;
		this.loaded = null;
		return true;
	},
	// Uploads what is behind a surface and blurs it. A scene already loaded is kept.
	load(scene, sigma) {
		if (this.loaded?.scene === scene && this.loaded.version === scene.version) return;
		const { gl } = this, { width, height } = scene.canvas;
		gl.bindTexture(gl.TEXTURE_2D, this.source);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene.canvas);
		this.loaded = { scene, version: scene.version, tex: this.source };
		if (!sigma) return;
		gl.useProgram(this.blur.program);
		gl.viewport(0, 0, width, height);
		gl.uniform1f(this.blur.at.sigma, sigma);
		this.targets.forEach(({ tex, fbo }, i) => {
			gl.bindTexture(gl.TEXTURE_2D, tex);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
			gl.bindTexture(gl.TEXTURE_2D, i ? this.targets[0].tex : this.source);
			gl.uniform2f(this.blur.at.stepUv, i ? 0 : 1 / width, i ? 1 / height : 0);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		});
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		this.loaded.tex = this.targets[1].tex;
	},
	// Draws shapes as one surface into the top-left of the shared canvas. `at` is where that corner
	// falls in the scene; sizes are CSS px and `px` is canvas px per CSS px.
	draw(shapes, at, size, scene, px, look) {
		const { gl } = this, { program, at: u } = this.glass, dp = look.density;
		const w = Math.round(size.width * px), h = Math.round(size.height * px);
		if (gl.canvas.width < w) gl.canvas.width = w;
		if (gl.canvas.height < h) gl.canvas.height = h;
		gl.useProgram(program);
		gl.viewport(0, gl.canvas.height - h, w, h);
		gl.bindTexture(gl.TEXTURE_2D, this.loaded.tex);
		gl.uniform2f(u.sceneSize, scene.width * dp, scene.height * dp);
		gl.uniform2f(u.origin, at.x * dp, at.y * dp);
		gl.uniform1f(u.bufferTop, gl.canvas.height);
		gl.uniform1f(u.pxScale, dp / px);
		gl.uniform1f(u.extrusion, look.extrusion * dp);
		gl.uniform1f(u.bevelWidth, look.bevel * dp);
		for (const k of ["strength", "aberration", "fresnelPower", "rimSharpness", "rimStrength", "rimFloor", "ior"]) gl.uniform1f(u[k], look[k]);
		gl.uniform1f(u.lightAngle, (look.lightAngle * Math.PI) / 180);
		const pack = (n, of) => {
			const out = new Float32Array(MAX * n);
			shapes.forEach((s, i) => out.set(of(s), i * n));
			return out;
		};
		gl.uniform1i(u.count, shapes.length);
		gl.uniform2fv(u.centers, pack(2, (s) => [(s.x + at.x) * dp, (s.y + at.y) * dp]));
		gl.uniform2fv(u.halfSizes, pack(2, (s) => [(s.w / 2) * dp, (s.h / 2) * dp]));
		gl.uniform4fv(u.cornerRadii, pack(4, (s) => s.corners.map((c) => c * dp)));
		gl.uniform4fv(u.tints, pack(4, (s) => s.tint));
		gl.uniform1fv(u.mergeRadii, pack(1, (s) => [s.merge * dp]));
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		return { w, h };
	},
};

// ---- What is behind the glass ----------------------------------------------
// Paints the part of the page under one surface: solid fills, images, canvases and text, in
// document order. SVG, gradients, borders and shadows are left out, so keep them from under glass.
const capture = (ctx, area) => {
	const text = (node, cs) => {
		ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
		ctx.fillStyle = cs.color;
		if ("letterSpacing" in ctx) ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
		// Words on one line share a top, so they draw as one run.
		const range = document.createRange();
		let run = "", at = null;
		const flush = () => {
			if (!at || at.bottom < area.top || at.top > area.bottom) return;
			const m = ctx.measureText(run), up = m.fontBoundingBoxAscent;
			ctx.fillText(run, at.left, at.top + (at.height - up - m.fontBoundingBoxDescent) / 2 + up);
		};
		for (const m of node.data.matchAll(/\S+\s*/g)) {
			range.setStart(node, m.index);
			range.setEnd(node, m.index + m[0].trimEnd().length);
			const r = range.getBoundingClientRect();
			if (at && Math.abs(r.top - at.top) < 2) run += m[0];
			else {
				flush();
				at = r;
				run = m[0];
			}
		}
		flush();
	};
	const paint = (el) => {
		if (el.matches("[data-glass], [data-sage-mesh]")) return;
		const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
		// A box that misses the area has nothing to add, unless it has no box of its own.
		if (cs.display !== "contents" && (r.bottom < area.top || r.top > area.bottom || r.right < area.left || r.left > area.right)) return;
		if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return;
		ctx.save();
		ctx.globalAlpha *= cs.opacity;
		const box = () => {
			const half = Math.min(r.width, r.height) / 2;
			ctx.beginPath();
			ctx.roundRect(r.left, r.top, r.width, r.height, [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map((c) => Math.min(parseFloat(c) || 0, half)));
		};
		ctx.fillStyle = cs.backgroundColor;
		box();
		ctx.fill();
		if (cs.overflowX !== "visible" || el instanceof HTMLImageElement) {
			box();
			ctx.clip();
		}
		// A cross-origin image would taint the canvas and block its upload.
		if (el instanceof HTMLImageElement && el.complete && el.naturalWidth && new URL(el.currentSrc, location.href).origin === location.origin) ctx.drawImage(el, r.left, r.top, r.width, r.height);
		for (const child of el.childNodes) {
			if (child.nodeType === 3) text(child, cs);
			else if (child instanceof HTMLElement) paint(child);
		}
		ctx.restore();
	};
	for (const el of document.body.children) if (el instanceof HTMLElement) paint(el);
};

// The gradient the mesh canvas's CSS paints, for the frames before the mesh runs and for reduced
// motion. It is smooth, so an eighth of the size is plenty.
const still = (canvas, el) => {
	const { width, height } = el.getBoundingClientRect(), css = getComputedStyle(el), k = 1 / 8;
	canvas.width = Math.max(2, width * k);
	canvas.height = Math.max(2, height * k);
	const ctx = canvas.getContext("2d");
	ctx.scale(k, k);
	const reach = (width + height) / 4;
	const g = ctx.createLinearGradient(width / 2 - reach, height / 2 - reach, width / 2 + reach, height / 2 + reach);
	[[0, 3], [0.38, 1], [0.7, 4], [1, 2]].forEach(([at, n]) => g.addColorStop(at, css.getPropertyValue(`--mesh-${n}`).trim()));
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, width, height);
};

// ---- Pieces and surfaces -------------------------------------------------
const number = (cs, name) => parseFloat(cs.getPropertyValue(`--${name}`));
const spring = (name) => getComputedStyle(document.documentElement).getPropertyValue(`--spring-${name}`).trim().split(" ").map(Number);
// shortcut: hex only, which every tint role is; parse through a canvas if one stops being.
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.trim().slice(i, i + 2), 16) / 255);

class Piece {
	constructor(surface, el) {
		this.el = el;
		this.press = new Anim(0, surface);   // How far it has grown.
		this.squish = new Anim(0, surface);  // How square its corners are.
		this.shove = new Anim(0, surface);   // How far its neighbours have given way.
		this.turn = new Anim(1, surface);    // From its last look to this one.
		this.out = new Anim(this.isOut() ? 1 : 0, surface);
		this.look = this.read();
		if (el.matches("a, button")) this.listen();
	}
	isOut() {
		return !this.el.dataset.from || this.el.hasAttribute("data-out");
	}
	read() {
		const cs = getComputedStyle(this.el);
		return {
			tint: [...rgb(cs.getPropertyValue("--tint")), number(cs, "alpha")],
			corners: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(parseFloat),
			pressed: number(cs, "pressed"),
		};
	}
	// The look right now, part way through a change of state.
	now() {
		const { look, from } = this, t = this.turn.value;
		if (!from || t === 1) return look;
		return {
			pressed: look.pressed,
			tint: look.tint.map((v, i) => clamp(lerp(from.tint[i], v, t))),
			corners: look.corners.map((v, i) => lerp(from.corners[i], v, t)),
		};
	}
	// Reads the look again: sprung after a change of state, at once after a change of theme.
	restyle(animate) {
		this.el.style.borderRadius = "";
		// A theme change part way through a change of state only swaps the colours it is heading for.
		if (!animate && this.turn.value !== 1) return void (this.look = this.read());
		const from = this.now();
		// A pill's radius is nominal; start and end from the corner it draws.
		const cap = (l) => ({ ...l, corners: l.corners.map((c) => Math.min(c, this.box.h / 2)) });
		this.look = cap(this.read());
		this.from = cap(from);
		this.turn.value = animate ? 0 : 1;
		this.turn.to(1, spring("checked"));
		const out = this.isOut() ? 1 : 0;
		if (this.out.target !== out) this.out.to(out, spring(out ? "expand" : "collapse"));
	}
	listen() {
		const { el, press, squish, shove } = this;
		const release = number(getComputedStyle(el), "press-release");
		let down = false, held = false;
		// A release waits until the press is most of the way in, so a quick tap still shows.
		const settle = () => {
			if (!held || press.value < release) return;
			held = false;
			press.to(0, spring("press"));
			shove.to(0, spring("shove"));
		};
		press.onstep = settle;
		const set = (on) => {
			if (on === down) return;
			down = on;
			squish.to(on ? 1 : 0, spring("squish"));
			held = !on;
			if (on) {
				press.to(1, spring("press"));
				shove.to(1, spring("shove"));
			} else settle();
		};
		el.addEventListener("pointerdown", (e) => e.button === 0 && set(true));
		el.addEventListener("keydown", (e) => (e.key === " " || e.key === "Enter") && set(true));
		for (const type of ["pointerup", "pointercancel", "pointerleave", "keyup", "blur"]) el.addEventListener(type, () => set(false));
	}
}

class Surface {
	version = 0;
	stale = true;
	constructor(root, scene) {
		this.root = root;
		this.shared = scene;
		root.classList.add("has-glass");
		this.canvas = document.createElement("canvas");
		this.canvas.className = "glass__canvas";
		this.canvas.setAttribute("aria-hidden", "true");
		root.prepend(this.canvas);
		const cs = getComputedStyle(root), n = (name) => number(cs, name);
		this.style = {
			bevel: n("bevel"), extrusion: n("extrusion"), density: n("glass-density"), blur: n("glass-blur"),
			strength: n("glass-strength"), aberration: n("glass-aberration"), lightAngle: n("glass-light-angle"),
			fresnelPower: n("glass-fresnel-power"), rimSharpness: n("glass-rim-sharpness"), rimStrength: n("glass-rim-strength"),
			rimFloor: n("glass-rim-floor"), ior: n("glass-ior"),
		};
		this.grow = n("press-scale") - 1;
		this.travel = n("glass-merge-travel");
		this.pieces = [...root.querySelectorAll("[data-piece]")].slice(0, MAX).map((el) => new Piece(this, el));
		const sizes = new ResizeObserver(() => this.measure());
		sizes.observe(root);
		for (const p of this.pieces) sizes.observe(p.el);
		new MutationObserver((list) => {
			for (const p of this.pieces) if (list.some((m) => m.target === p.el)) p.restyle(true);
		}).observe(root, { subtree: true, attributes: true, attributeFilter: ["aria-pressed", "data-out"] });
		// Pieces in a popover come out when it opens. A closed popover has no layout to measure, and
		// the button that opened it can look different while it is open.
		root.addEventListener("beforetoggle", (e) => e.newState === "open" || this.flag(e.target, false), true);
		root.addEventListener("toggle", (e) => {
			if (e.newState === "open") {
				this.measure();
				this.flag(e.target, true);
			}
			for (const p of this.pieces) p.restyle(true);
		}, true);
		this.measure();
	}
	flag(within, on) {
		for (const p of this.pieces) if (within.contains(p.el)) p.el.toggleAttribute("data-out", on);
	}
	dirty() {
		passes.add(this);
		request();
	}
	// Where CSS puts each piece at rest, from the surface's corner, and the canvas that covers them.
	measure() {
		const base = this.root.getBoundingClientRect();
		for (const p of this.pieces) {
			p.el.style.translate = "";
			const r = p.el.getBoundingClientRect();
			if (r.width || !p.box) p.box = { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
		}
		const boxes = this.pieces.map((p) => p.box).filter((b) => b.w), pad = 16;
		const left = Math.floor(Math.min(...boxes.map((b) => b.x)) - pad), top = Math.floor(Math.min(...boxes.map((b) => b.y)) - pad);
		const width = Math.ceil(Math.max(...boxes.map((b) => b.x + b.w)) + pad) - left, height = Math.ceil(Math.max(...boxes.map((b) => b.y + b.h)) + pad) - top;
		this.area = { left, top, width, height };
		this.px = clamp(devicePixelRatio || 1, 2, 3);
		this.canvas.width = Math.round(width * this.px);
		this.canvas.height = Math.round(height * this.px);
		Object.assign(this.canvas.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
		this.stale = true;
		this.dirty();
	}
	// Every piece's shape this frame, from the canvas's corner. Moves the elements on them to match.
	shapes() {
		const line = this.pieces.filter((p) => !p.el.dataset.from);
		const connected = this.root.hasAttribute("data-connected");
		const push = (p) => Math.max(0, p.press.value);
		const moved = connected && trade(line.map(push), line.map((p) => p.shove.value), line.map((p) => p.box.w * this.grow));
		let x = line[0]?.box.x ?? 0;
		return this.pieces.map((p) => {
			const { box, el } = p, i = line.indexOf(p), look = p.now();
			const s = { w: box.w * (1 + push(p) * this.grow), h: box.h * (1 + push(p) * this.grow), x: box.x + box.w / 2, y: box.y + box.h / 2, merge: 0, tint: look.tint };
			s.corners = look.corners.map((c) => lerp(Math.min(c, box.h / 2), look.pressed, p.squish.value));
			if (moved && i >= 0) {
				if (i > 0) x += box.x - line[i - 1].box.x - line[i - 1].box.w + moved.gaps[i - 1];
				s.w = Math.max(0, box.w + moved.sizes[i]);
				s.x = x + s.w / 2;
				x += s.w;
			}
			if (el.dataset.from) {
				// It leaves its source as a bead, travels, then widens; its content comes last.
				const e = p.out.value, source = document.getElementById(el.dataset.from), from = this.pieces.find((q) => q.el === source)?.box ?? box;
				const wide = clamp((e - 0.5) / 0.4), size = clamp(e * 2);
				if (e <= 0.001) return null;
				s.x = lerp(clamp(from.x + from.w / 2, box.x + box.h / 2, box.x + box.w - box.h / 2), s.x, wide);
				s.y = lerp(from.y + from.h / 2, s.y, e);
				s.w = lerp(box.h, s.w, wide) * size;
				s.h *= size;
				s.corners = s.corners.map((c) => c * size);
				s.merge = this.travel * clamp(4 * e * (1 - e));
				el.style.opacity = clamp((e - 0.9) / 0.1);
			} else {
				const dx = s.x - box.x - box.w / 2;
				el.style.translate = dx ? `${dx.toFixed(2)}px` : "";
			}
			// The element keeps up with its corners, so its hover fill and focus ring do too.
			el.style.borderRadius = p.squish.value || p.turn.value !== 1 ? s.corners.map((c) => `${Math.max(0, c).toFixed(2)}px`).join(" ") : "";
			s.x -= this.area.left;
			s.y -= this.area.top;
			return s;
		}).filter(Boolean);
	}
	draw() {
		if (!this.root.isConnected || !renderer.ready()) return;
		const { area, px } = this, base = this.root.getBoundingClientRect();
		const at = { x: base.left + area.left, y: base.top + area.top };
		const shapes = this.shapes();
		let scene = this.shared;
		if (!scene) {
			scene = this.own ??= { canvas: document.createElement("canvas"), version: 0 };
			if (this.stale) {
				scene.canvas.width = this.canvas.width;
				scene.canvas.height = this.canvas.height;
				const ctx = scene.canvas.getContext("2d");
				ctx.fillStyle = getComputedStyle(document.body).backgroundColor;
				ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
				ctx.setTransform(px, 0, 0, px, -at.x * px, -at.y * px);
				capture(ctx, { left: at.x, top: at.y, right: at.x + area.width, bottom: at.y + area.height });
				scene.width = area.width;
				scene.height = area.height;
				scene.version++;
				this.stale = false;
			}
			at.x = at.y = 0;
		}
		// The mesh is smooth already, so only a captured page is blurred. Skia turns a blur radius
		// into a gaussian sigma this way.
		const { blur, density } = this.style;
		renderer.load(scene, this.shared ? 0 : ((0.57735 * blur * density + 0.5) / density) * px);
		const { w, h } = renderer.draw(shapes, at, area, scene, px, this.style);
		const out = this.canvas.getContext("2d");
		out.clearRect(0, 0, w, h);
		out.drawImage(renderer.gl.canvas, 0, 0, w, h, 0, 0, w, h);
	}
}

export const glass = (roots = document.querySelectorAll("[data-glass]")) => {
	const plain = ["(prefers-reduced-transparency: reduce)", "(prefers-contrast: more)", "(forced-colors: active)"];
	if (!roots.length || plain.some((q) => matchMedia(q).matches) || !renderer.ready()) return;

	// On a page with a mesh every surface bends one shared copy of it.
	const field = document.querySelector("[data-sage-mesh]");
	const scene = field && { canvas: document.createElement("canvas"), version: 0 };
	const rest = scene?.canvas;
	const settle = () => {
		if (!scene) return;
		const el = document.querySelector("[data-sage-mesh]"), r = el.getBoundingClientRect();
		still(rest, el);
		Object.assign(scene, { canvas: rest, width: r.width, height: r.height });
		scene.version++;
	};
	settle();
	const surfaces = [...roots].map((root) => new Surface(root, scene));
	if (scene) onMesh = (canvas) => {
		scene.canvas = canvas;
		scene.version++;
		renderer.ready() && renderer.load(scene, 0);
		for (const s of surfaces) s.dirty();
	};

	const refresh = () => {
		for (const s of surfaces) {
			s.stale = true;
			s.dirty();
		}
	};
	const resize = () => {
		settle();
		for (const s of surfaces) s.measure();
	};
	addEventListener("resize", resize);
	new MutationObserver(() => {
		settle();
		for (const s of surfaces) for (const p of s.pieces) p.restyle(false);
		refresh();
	}).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
	if (scene) return;

	// The page behind moves: capture it again while it does.
	addEventListener("scroll", refresh, { capture: true, passive: true });
	addEventListener("load", refresh, true);
	document.fonts.ready.then(refresh);
	let moving = 0;
	const follow = () => {
		if (!moving) return;
		refresh();
		requestAnimationFrame(follow);
	};
	const count = (by) => (e) => {
		if (e.target.closest?.("[data-glass]")) return;
		const was = moving;
		moving = Math.max(0, moving + by);
		if (!was && moving) follow();
		else refresh();
	};
	for (const type of ["transitionrun", "animationstart"]) document.addEventListener(type, count(1));
	for (const type of ["transitionend", "transitioncancel", "animationend", "animationcancel"]) document.addEventListener(type, count(-1));
};
