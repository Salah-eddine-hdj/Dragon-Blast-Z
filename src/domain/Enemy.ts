import type { Hitbox, Colision } from '../../common/Hitbox';
import type { Position } from '../../common/Position';

export class Enemy implements Colision {
	pos: Position;
	speed: number;
	width: number;
	height: number;
	constructor(
		canvasWidth: number,
		randomY: number,
		imageWidth: number,
		imageHeight: number
	) {
		this.pos = { x: canvasWidth, y: randomY };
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

	getHitbox(): Hitbox {
		const padding = 8;
		return {
			pos: {
				x: this.pos.x + padding, // on ajoute le padding pour faire en sorte de pas toucher en tappant lextremite de limage mais le centre
				y: this.pos.y + padding,
			},
			width: this.width - padding * 2,
			height: this.height - padding * 2,
		};
	}
}
