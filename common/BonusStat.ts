import type EnumBonus from "../src/data/EnumBonus";
import type { Hitbox } from "./Hitbox";
import type { Position } from "./Position";

export default interface BonusStat{

    pos: Position;
    width: number;
    height: number;

    randomBonus():EnumBonus;

    getHitbox(): Hitbox;

}