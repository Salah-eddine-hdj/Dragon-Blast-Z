import type { EnemyStat } from '../../common/EnemyStat';
import type { Hitbox } from '../../common/Hitbox';
import type { Position } from '../../common/Position';

export class Boss implements EnemyStat {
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
		this.width = imageWidth;
		this.height = imageHeight;
		this.speed = 2.5;
		this.shoots = shoots;

		this.pos = { x: 1500, y: 914 / 2 };

		this.vx = -this.speed;
		this.vy = this.speed;
	}

	move(): void {
		this.pos.x += this.vx;
		this.pos.y += this.vy;
		if (this.pos.x <= 960) {
			this.vx = Math.abs(this.vx);
			this.pos.x = 960;
		} else if (this.pos.x + this.width >= 1920) {
			this.vx = -Math.abs(this.vx);
			this.pos.x = 1920 - this.width;
		}
		if (this.pos.y <= 0) {
			this.vy = Math.abs(this.vy);
			this.pos.y = 0;
		} else if (this.pos.y + this.height >= 914) {
			this.vy = -Math.abs(this.vy);
			this.pos.y = 914 - this.height;
		}
	}

	getHitbox(): Hitbox {
		const padding = 10;
		return {
			pos: { x: this.pos.x + padding, y: this.pos.y + padding },
			width: this.width - padding * 2,
			height: this.height - padding * 2,
		};
	}

	outField(): boolean {
		return false;
	}
}
