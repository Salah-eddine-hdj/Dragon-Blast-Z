import type { Position } from '../../common/Position';

export class Projectile {
	pos: Position;
	speed: number;
	constructor(
        canvasWidth: number,
		canvasHeight: number,
	){
        this.speed = 4;
        this.pos = { x: canvasWidth, y: canvasHeight };
    }

    move(){
		this.pos.x += this.speed; 
	}

    //Fonction pour gérer le rebond sur les cotés
    bounce(){
        // A FAIRE
    }

    //fonction pour gérer le déplacement vers le joueur
    homing(){
        // A FAIRE
    }

}
