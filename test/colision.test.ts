import { describe, it, expect } from 'vitest';

function checkCollision(
	ax: number,
	ay: number,
	aLargeur: number,
	aHauteur: number,
	bx: number,
	by: number,
	bLargeur: number,
	bHauteur: number
): boolean {
	return (
		ax < bx + bLargeur &&
		ax + aLargeur > bx &&
		ay < by + bHauteur &&
		ay + aHauteur > by
	);
}

describe('checkCollision', () => {
	it('détecte une collision', () => {
		expect(checkCollision(0, 0, 50, 50, 25, 25, 50, 50)).toBe(true);
	});

	it('pas de collision', () => {
		expect(checkCollision(0, 0, 50, 50, 100, 100, 50, 50)).toBe(false);
	});
});
