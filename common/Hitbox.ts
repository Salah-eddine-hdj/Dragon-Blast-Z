import type { Position } from './Position';

export interface Hitbox {
	pos: Position;
	width: number;
	height: number;
}

export interface Colision {
	// faire en sorte que chaque comportement implemnts cette interface pour gerer les
	getHitbox(): Hitbox; //colision (boss, ennemis, et notre perso)
}
