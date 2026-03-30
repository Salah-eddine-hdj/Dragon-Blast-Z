export interface PlayerStat {
	x: number;
	y: number;
	speed: number;
	width: number;
	height: number;
	vx: number;
	vy: number;
	lives: number;
	targetX: number;
	targetY: number;
	ki: number;
	kiMax: number;
	character: string;
	pseudo: string;
	score: number;
	dragonBallCount: number;
	isSuperSaiyan: boolean;
	transformationAt: number;
	isKamehameha: boolean; 
    kamehamehaAt: number;
}
