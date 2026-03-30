import type { PlayerStat } from '../../common/PlayerStat';

export const vegetaSprites = {
	mouvements: {
		base: { sx: 292, sy: 280, width: 28, height: 46 },
		gauche: { sx: 408, sy: 203, width: 29, height: 48 },
		droite: { sx: 193, sy: 218, width: 54, height: 33 },
		bas: { sx: 247, sy: 270, width: 26, height: 56 },
		haut: { sx: 111, sy: 274, width: 30, height: 52 },
		attaque: { sx: 175, sy: 611, width: 34, height: 47 },
	},

	superSaiyan: [
		{ sx: 397, sy: 1065, width: 53, height: 48 },
		{ sx: 468, sy: 1060, width: 49, height: 53 },
		{ sx: 532, sy: 1057, width: 44, height: 56 },
		{ sx: 600, sy: 1036, width: 63, height: 77 },
		{ sx: 677, sy: 1062, width: 33, height: 51 },
		{ sx: 320, sy: 1523, width: 33, height: 49 },
	],

	finalFlash: [
		{ sx: 111, sy: 1495, width: 65, height: 86 },
		{ sx: 187, sy: 1497, width: 69, height: 83 },
		{ sx: 264, sy: 1522, width: 42, height: 50 },
		{ sx: 320, sy: 1523, width: 33, height: 49 },
		{ sx: 362, sy: 1514, width: 70, height: 68 },
		{ sx: 448, sy: 1457, width: 503, height: 181 },
	],
};

export function choisirSpriteVegeta(pos: PlayerStat) {
	if (pos.isSuperSaiyan) {
		const tempsEcoule = Date.now() - pos.transformationAt;
		const frameIndex = Math.min(Math.floor(tempsEcoule / 100), 5);

		return vegetaSprites.superSaiyan[frameIndex];
	}
	if (pos.vy < 0) return vegetaSprites.mouvements.haut;
	if (pos.vy > 0) return vegetaSprites.mouvements.bas;
	if (pos.vx < 0) return vegetaSprites.mouvements.gauche;
	if (pos.vx > 0) return vegetaSprites.mouvements.droite;
	return vegetaSprites.mouvements.base;
}
