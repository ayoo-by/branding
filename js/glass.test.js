import { expect, test } from "bun:test";
import { Anim, trade } from "./glass.js";

const sum = (list) => list.reduce((a, b) => a + b, 0);

test("a press never changes the width of a connected group", () => {
	for (const shove of [0, 0.4, 1.2]) {
		const { sizes, gaps } = trade([0, 1, 0], [0, shove, 0], [5, 5, 5]);
		expect(sum(sizes) + sum(gaps)).toBeCloseTo(0);
		expect(sizes[1]).toBe(5);
	}
	expect(trade([1], [1], [5])).toEqual({ sizes: [0], gaps: [] });
});

test("a spring settles on its target", () => {
	globalThis.matchMedia = () => ({ matches: false });
	globalThis.requestAnimationFrame = () => 1;
	for (const spec of [[0.8, 200], [0.45, 60], [1, 50]]) {
		const a = new Anim(0, { dirty() {} });
		a.to(1, spec);
		for (let i = 0; i < 600 && (a.value !== 1 || a.velocity); i++) a.step(1 / 60);
		expect(a.value).toBe(1);
	}
});
