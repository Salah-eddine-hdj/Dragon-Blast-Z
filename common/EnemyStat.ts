import type { Position } from './Position';
import type { Hitbox } from './Hitbox';

export interface EnemyStat {
	pos: Position;
	speed: number;
	width: number;
	height: number;
	shoots: boolean;

	move(): void;

	outField(): boolean;
	getHitbox(): Hitbox;
}
