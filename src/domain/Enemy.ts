import type { Position } from '../../common/Position';

export class Enemy {
	pos: Position;
	speed: number;
	width: number;
	height: number;
	constructor(
		canvasWidth: number,
		canvasHeight: number,
		imageWidth: number,
		imageHeight: number
	) {
		this.pos = { x: canvasWidth, y: canvasHeight };
		this.speed = 2;
		this.width = imageWidth;
		this.height = imageHeight;
	}

	move(): void {
		this.pos.x -= this.speed;
	}

	outField(): boolean {
		return this.pos.x + this.width < 0;
	}
}
