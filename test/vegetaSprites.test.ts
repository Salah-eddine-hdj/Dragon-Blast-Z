import { describe, it, expect } from 'vitest';
import { choisirSpriteVegeta, vegetaSprites } from '../src/data/vegetaSprites';

describe('choisirSpriteVegeta', () => {
	it('retourne le sprite haut quand vy < 0', () => {
		const resultat = choisirSpriteVegeta(0, -1);
		expect(resultat).toEqual(vegetaSprites.mouvements.haut);
	});

	it('retourne le sprite bas quand vy > 0', () => {
		const resultat = choisirSpriteVegeta(0, 1);
		expect(resultat).toEqual(vegetaSprites.mouvements.bas);
	});

	it('retourne le sprite gauche quand vx < 0', () => {
		const resultat = choisirSpriteVegeta(-1, 0);
		expect(resultat).toEqual(vegetaSprites.mouvements.gauche);
	});

	it('retourne le sprite droite quand vx > 0', () => {
		const resultat = choisirSpriteVegeta(1, 0);
		expect(resultat).toEqual(vegetaSprites.mouvements.droite);
	});

	it('retourne le sprite droite quand immobile', () => {
		const resultat = choisirSpriteVegeta(0, 0);
		expect(resultat).toEqual(vegetaSprites.mouvements.droite);
	});
});
