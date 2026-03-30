import type { PlayerStat } from '../../common/PlayerStat';

export const gokuSprites = {
	mouvements: {
		gauche: { sx: 68, sy: 204, width: 31, height: 51 },
		droite: { sx: 185, sy: 212, width: 38, height: 43 },
		bas: { sx: 245, sy: 276, width: 28, height: 57 },
		haut: { sx: 160, sy: 278, width: 32, height: 45 },
		attaque: { sx: 333, sy: 805, width: 40, height: 49 },
	},

	superSaiyan: [
		{ sx: 397, sy: 931, width: 53, height: 52 }, // totues les frames pour se transformer
		{ sx: 468, sy: 926, width: 49, height: 57 },
		{ sx: 535, sy: 922, width: 44, height: 61 },
		{ sx: 600, sy: 905, width: 63, height: 78 },
		{ sx: 682, sy: 928, width: 27, height: 55 },
		{ sx: 120, sy: 1046, width: 33, height: 52 },
	],

	kamehameha: [
		{ sx: 68, sy: 1046, width: 38, height: 52 }, //pareil qu'avant pour lancer le kamehameha
		{ sx: 120, sy: 1046, width: 33, height: 52 },
		{ sx: 173, sy: 1046, width: 32, height: 52 },
		{ sx: 220, sy: 1040, width: 54, height: 58 },
		{ sx: 295, sy: 1047, width: 34, height: 51 },
		{ sx: 353, sy: 1047, width: 39, height: 51 },
		{ sx: 412, sy: 1006, width: 419, height: 128 },
	],

	teleportation: [
		{ sx: 577, sy: 202, width: 31, height: 53 },
		{ sx: 615, sy: 202, width: 31, height: 53 },
		{ sx: 659, sy: 204, width: 27, height: 51 },
	],
};

export function choisirSpriteGoku(pos: PlayerStat) {
	
	if (pos.isKamehameha) {
        const tempsEcoule = Date.now() - pos.kamehamehaAt;
        const frameIndex = Math.min(Math.floor(tempsEcoule / 100), 6);

        return gokuSprites.kamehameha[frameIndex];
    }
	
	
	if (pos.isSuperSaiyan) {
		const tempsEcoule = Date.now() - pos.transformationAt;
		const frameIndex = Math.min(Math.floor(tempsEcoule / 100), 5);

		return gokuSprites.superSaiyan[frameIndex];
	}
	if (pos.vy < 0) return gokuSprites.mouvements.haut;

	if (pos.vy > 0) return gokuSprites.mouvements.bas;

	if (pos.vx < 0) return gokuSprites.mouvements.gauche;
	if (pos.vx > 0) return gokuSprites.mouvements.droite;

	return gokuSprites.mouvements.gauche; // par defaut on met l'image qu'on avait depuis le debut
}
