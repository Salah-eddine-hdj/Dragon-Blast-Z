import type { EnemyStat } from '../../common/EnemyStat';
import type { Hitbox } from '../../common/Hitbox';
import type { Position } from '../../common/Position';

export class Boss implements EnemyStat {
	//jpense que cest mieux que faire extends
	pos: Position;
	speed: number;
	width: number;
	height: number;
	shoots: boolean;
	vy: number;
	vx: number;
	constructor(
		canvasWidth: number,
		randomY: number,
		imageWidth: number,
		imageHeight: number,
		shoots: boolean
	) {
		this.pos = { x: canvasWidth, y: randomY };
		this.speed = 2.5;
		this.width = imageWidth;
		this.height = imageHeight;
		this.shoots = true;
		this.vx = -this.speed;
		this.vy = -this.speed;
	}

	outField(): boolean {
		return false; // le boss peut pas sortir si il est pas mort
	}

	move(): void {
		//va bouger en zigzag comme le monstre du 1er tp et rebondit sur les cotes du canvas
		this.pos.x += this.vx;
		this.pos.y += this.vy;
		if (this.pos.x <= 0 || this.pos.x + this.width >= 1920) {
			this.vx *= -1;
		}
		if (this.pos.y <= 0 || this.pos.y + this.height >= 914) {
			this.vy *= -1;
		}
	}

	getHitbox(): Hitbox {
		const padding = 10;
		return {
			pos: {
				x: this.pos.x + padding, // on ajoute le padding pour faire en sorte de pas toucher en tappant lextremite de limage mais le centre
				y: this.pos.y + padding,
			},
			width: 300 - padding * 2,
			height: 300 - padding * 2,
		};
	}
}
