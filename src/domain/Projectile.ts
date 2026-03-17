import type { Position } from '../../common/Position';

export class Projectile {
	pos: Position;
	speed: number;
    width: number;
	height: number;

	constructor(
        canvasWidth: number,
		canvasHeight: number,
        imageWidth: number,
		imageHeight: number
	){
        this.speed = 8;
        this.pos = { x: canvasWidth, y: canvasHeight };
        this.width = imageWidth;
		this.height = imageHeight;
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
