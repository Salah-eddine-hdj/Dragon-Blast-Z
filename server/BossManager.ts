import { Boss } from '../src/domain/Boss.ts';
import type { BossState } from './types.ts';
import type { Hitbox } from '../common/Hitbox.ts';

const BOSS_MAX_HP = 10;
const BOSS_SCORE_INTERVAL = 10; // mis pour tester changer par la suite

export class BossManager {
	private boss: Boss | null = null;
	private bossHp = 0;
	private nextApparition = BOSS_SCORE_INTERVAL;
	private canvasWidth: number;
	private canvasHeight: number;

	constructor(canvasWidth: number, canvasHeight: number) {
		this.canvasWidth = canvasWidth;
		this.canvasHeight = canvasHeight;
	}

	//spawn si le score de lequipe est de 50
	update(totalTeamScore: number): void {
		// Spawn si on atteint un nouveau palier et qu'aucun boss n'est déjà en jeu
		if (totalTeamScore >= this.nextApparition && this.boss === null) {
			this.spawnBoss();
			this.nextApparition += BOSS_SCORE_INTERVAL;
		}
		this.boss?.move();
	}

	hit(): boolean {
		if (this.boss === null) return false;
		this.bossHp -= 1;
		if (this.bossHp <= 0) {
			this.boss = null;
			return true;
		}
		return false;
	}

	collidesWithHitbox(hb: Hitbox): boolean {
		if (this.boss === null) return false;
		const bossHb = this.boss.getHitbox();
		return (
			hb.pos.x < bossHb.pos.x + bossHb.width &&
			hb.pos.x + hb.width > bossHb.pos.x &&
			hb.pos.y < bossHb.pos.y + bossHb.height &&
			hb.pos.y + hb.height > bossHb.pos.y
		);
	}

	//on voit si il est 'vivant' pour envoyer au client
	public getState(): BossState | null {
		if (this.boss === null) return null;
		return {
			pos: this.boss.pos,
			width: this.boss.width,
			height: this.boss.height,
			hp: this.bossHp,
			maxHp: BOSS_MAX_HP,
		};
	}

	isAlive(): boolean {
		return this.boss !== null;
	}
	reset(): void {
		this.boss = null;
		this.bossHp = 0;
		this.nextApparition = BOSS_SCORE_INTERVAL;
	}

	private spawnBoss(): void {
		this.boss = new Boss(1920, this.canvasHeight / 2, 250, 250, false);
		this.boss.pos.x = 1600;
		this.bossHp = BOSS_MAX_HP;
	}
}
