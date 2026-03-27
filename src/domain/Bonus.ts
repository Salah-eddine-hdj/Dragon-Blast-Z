import type BonusStat from "../../common/BonusStat";
import type { Hitbox } from "../../common/Hitbox";
import type { Position } from "../../common/Position";
import EnumBonus from "../data/EnumBonus";

export default class Bonus implements BonusStat{
    pos: Position;
    width: number;
    height: number;

    constructor(
        canvasHeight: number,
		canvasWidth: number,
        imageWidth: number,
		imageHeight: number,){
            this.pos = { x: canvasWidth, y: canvasHeight };
            this.height = imageHeight;
            this.width = imageWidth;
    }

    // A FAIRE POUR BONUS ALEATOIRE
    randomBonus(): EnumBonus {
        throw new Error("Method not implemented.");
    }


    //Hitbox du bonus
    getHitbox(): Hitbox {
        return {
			pos: {
				x: this.pos.x,
				y: this.pos.y,
			},
            width : this.width,
            height: this.height
		};
    }


}