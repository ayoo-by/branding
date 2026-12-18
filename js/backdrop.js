// Sage backdrop: the mesh gradient behind the page and the Liquid Glass edge lens.
// Shared by the ayoo.by theme, which bundles it, and quickname, which serves it as a module.
// Both parts are enhancements: with no script the canvas keeps the static gradient its CSS
// paints, and the glass keeps its plain blur over it.

const NS = "http://www.w3.org/2000/svg";

// ---- Mesh gradient -------------------------------------------------------
// One Stripe-style WebGL gradient on canvas[data-sage-mesh]. The library reads
// --gradient-color-1..4 off the canvas once, so a theme change rebuilds it on a fresh canvas.
// Reduced motion skips it and leaves the static gradient.
export const mesh = (Gradient, canvas = document.querySelector("[data-sage-mesh]")) => {
	if (!canvas || !Gradient || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
		grad.initGradient("#" + canvas.id);
	};
	start();
	new MutationObserver(start).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
};

// ---- Edge lens -----------------------------------------------------------
// For each [data-sage-lens] element, the glass moves to a .lens layer clipped to the element's
// outline, with a 1px rim drawn along it. A [data-sage-cutout] child is cut out of that outline
// at the bottom-right, so it sits on the backdrop, not on the glass. In Chromium the layer's
// backdrop also runs through an SVG displacement map that bends whatever passes under a band
// along the edges, like a thick pane; other browsers cannot filter a backdrop with SVG and keep
// the plain blur. The element gets .has-lens so its CSS can hand the glass over to the layer.
const BEZEL = 16;     // Blur sigma, in CSS px, of the mask the map is taken from; the band is about 2.5 times this.
const STRENGTH = 64;  // The feDisplacementMap scale: a pixel moves at most half this far.

// The outline, clockwise from the top-left: radius R on the outer corners and, with a cut-out of
// w x h, radius r on its three curves (the two where the edges turn in, and its own corner).
const outline = (W, H, R, cut) => {
	const head = [`M0 ${R}`, `A${R} ${R} 0 0 1 ${R} 0`, `L${W - R} 0`, `A${R} ${R} 0 0 1 ${W} ${R}`];
	const tail = [`A${R} ${R} 0 0 1 0 ${H - R}`, "Z"];
	if (!cut) return [...head, `L${W} ${H - R}`, `A${R} ${R} 0 0 1 ${W - R} ${H}`, `L${R} ${H}`, ...tail].join("");
	const { w, h, r } = cut;
	return [...head,
		`L${W} ${H - h - r}`, `A${r} ${r} 0 0 1 ${W - r} ${H - h}`,
		`L${W - w + r} ${H - h}`, `A${r} ${r} 0 0 0 ${W - w} ${H - h + r}`,
		`L${W - w} ${H - r}`, `A${r} ${r} 0 0 1 ${W - w - r} ${H}`,
		`L${R} ${H}`, ...tail].join("");
};

// The displacement map, at half size: blur the outline's mask and take its gradient, which points
// inward and is strongest at the edge. Red carries x and green y, with 128 as no shift.
const lensMap = (d, W, H) => {
	const s = 0.5, w = Math.max(2, Math.round(W * s)), h = Math.max(2, Math.round(H * s));
	const cv = document.createElement("canvas");
	cv.width = w;
	cv.height = h;
	const ctx = cv.getContext("2d", { willReadFrequently: true });
	ctx.filter = `blur(${BEZEL * s}px)`;
	ctx.scale(s, s);
	ctx.fillStyle = "#fff";
	ctx.fill(new Path2D(d));
	const src = ctx.getImageData(0, 0, w, h).data;
	const a = (x, y) => src[(Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))) * 4 + 3];
	const gx = new Float32Array(w * h), gy = new Float32Array(w * h);
	let max = 1;
	for (let y = 0; y < h; y++) {
		for (let x = 0; x < w; x++) {
			const i = y * w + x;
			gx[i] = a(x + 1, y) - a(x - 1, y);
			gy[i] = a(x, y + 1) - a(x, y - 1);
			max = Math.max(max, Math.hypot(gx[i], gy[i]));
		}
	}
	const out = ctx.createImageData(w, h);
	for (let i = 0; i < w * h; i++) {
		out.data[i * 4] = 128 + Math.round((gx[i] / max) * 127);
		out.data[i * 4 + 1] = 128 + Math.round((gy[i] / max) * 127);
		out.data[i * 4 + 2] = 128;
		out.data[i * 4 + 3] = 255;
	}
	ctx.setTransform(1, 0, 0, 1, 0, 0);
	ctx.filter = "none";
	ctx.putImageData(out, 0, 0);
	return cv.toDataURL("image/png");
};

const svg = (name, attrs = {}) => {
	const el = document.createElementNS(NS, name);
	for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
	return el;
};

export const lens = (els = document.querySelectorAll("[data-sage-lens]")) => {
	if (!els.length) return;
	const bends = !!navigator.userAgentData?.brands?.some((b) => b.brand === "Chromium");
	let defs = null;
	if (bends) {
		defs = svg("svg", { "aria-hidden": "true", width: 0, height: 0 });
		defs.style.position = "absolute";
		document.body.append(defs);
	}
	els.forEach((el, n) => {
		const layer = document.createElement("div");
		layer.className = "lens";
		layer.setAttribute("aria-hidden", "true");
		const rim = svg("svg", { class: "lens__rim", focusable: "false" });
		const rimPath = svg("path");
		rim.append(rimPath);
		layer.append(rim);
		el.prepend(layer);
		el.classList.add("has-lens");

		let map = null, filter = null;
		if (bends) {
			filter = svg("filter", { id: `sage-lens-${n}`, x: 0, y: 0, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
			map = svg("feImage", { x: 0, y: 0, preserveAspectRatio: "none", result: "map" });
			filter.append(map, svg("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: STRENGTH, xChannelSelector: "R", yChannelSelector: "G" }));
			defs.append(filter);
			layer.style.setProperty("--lens", `url(#sage-lens-${n})`);
		}

		const cutout = el.querySelector("[data-sage-cutout]");
		let timer = 0, drawn = "";
		const update = () => {
			const W = el.clientWidth, H = el.clientHeight;
			if (!W || !H) return;
			const R = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
			const cut = cutout && cutout.offsetWidth
				? { w: cutout.offsetWidth, h: cutout.offsetHeight, r: parseFloat(getComputedStyle(cutout).borderTopLeftRadius) || 0 }
				: null;
			const d = outline(W, H, R, cut);
			layer.style.clipPath = `path("${d}")`;
			rim.setAttribute("viewBox", `0 0 ${W} ${H}`);
			rimPath.setAttribute("d", d);
			if (!bends) return;
			filter.setAttribute("width", W);
			filter.setAttribute("height", H);
			map.setAttribute("width", W);
			map.setAttribute("height", H);
			// While the element springs to a new size the old map stretches with it; redraw once it settles.
			clearTimeout(timer);
			timer = setTimeout(() => {
				if (d === drawn) return;
				drawn = d;
				map.setAttribute("href", lensMap(d, W, H));
			}, 140);
		};
		new ResizeObserver(update).observe(el);
		update();
	});
};
