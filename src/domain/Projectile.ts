import type { Position } from '../../common/Position';
import type { ProjectileStat } from '../../common/ProjectileStat';

export class Projectile {
	pos: Position;
	speed: number;
	width: number;
	height: number;
	vx: number;
	vy: number;
	bounce: boolean;
	homing: boolean;
	cost: number;

	constructor(
		canvasWidth: number,
		canvasHeight: number,
		imageWidth: number,
		imageHeight: number,
		cost: number
	) {
		this.pos = { x: canvasWidth, y: canvasHeight };
		this.speed = 8;
		this.width = imageWidth;
		this.height = imageHeight;
		this.vx = 1; // va a droite par défaut
		this.vy = 0;
		this.cost = cost;
		this.bounce = false;
		this.homing = false;
	}

	get stat(): ProjectileStat {
		return {
			pos: this.pos,
			speed: this.speed,
			vx: this.vx,
			vy: this.vy,
			bounce: this.bounce,
			homing: this.homing,
			width: this.width,
			height: this.height,
			cost: this.cost
			
		};
	}

	move() {
		this.pos.x += this.vx * this.speed;
		this.pos.y += this.vy * this.speed;
	}

	//Fonction pour gérer le rebond sur les cotés
	bounceWall() {
		// A FAIRE
	}

	//fonction pour gérer le déplacement vers le joueur
	homingToEnnemy() {
		// A FAIRE
	}
}
