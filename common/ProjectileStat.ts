import type { Position } from './Position';

export interface ProjectileStat {
	pos: Position;
	speed: number;
	vx: number;
	vy: number;
	bounce: boolean; //rebondit sur les cotés du canvas
	homing: boolean; //En mode missile tête chercheuse vers le Joueur
	width: number;
	height: number;
	cost: number;
}
