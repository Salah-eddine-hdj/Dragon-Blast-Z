import type { PlayerStat } from '../common/PlayerStat';
import type { ProjectileStat } from '../common/ProjectileStat';
import type { Position } from '../common/Position';

//nouveau types uniquement cote serveur le clien sen fout de savoir tout ca
export interface DragonBall {
	id: string;
	pos: Position;
	expiresAt: number;
}
export interface EnemyState {
	id: string;
	pos: Position;
	width: number;
	height: number;
}

export interface ProjectileState extends ProjectileStat {
	id: string;
	ownerId: string; // quel joueur a tiré
}

export interface GameState {
	enemies: EnemyState[];
	scores: Record<string, number>;
	players: Record<string, PlayerStat>;
	projectiles: ProjectileState[];
	boss: BossState | null;
	enemyProjectiles: EnemyProjectile[];
	dragonBalls: DragonBall[];
}

export interface BossState {
	pos: Position;
	width: number;
	height: number;
	hp: number;
	maxHp: number;
}

export interface EnemyProjectile extends ProjectileStat {
	id: string;
}
