import { Boss } from '../src/domain/Boss.ts';
import type { BossState } from './types.ts';
import type { Hitbox } from '../common/Hitbox.ts';
import type { EnemyProjectile } from './types.ts';
import type { Position } from '../common/Position.ts';

const BOSS_MAX_HP = 30;
const BOSS_SCORE_INTERVAL = 50; // mis pour tester changer par la suite

export class BossManager {
	private boss: Boss | null = null;
	private bossHp = 0;
	private bossapparition = 0;
	private nextBossScore = 0;    
    private currentInterval = 0;
	private canvasWidth: number;
	private canvasHeight: number;
	private projectiles: EnemyProjectile[] = [];
	private lastShotTime = 0;
	private projectileIdCounter = 0;
	private static SHOOT_INTERVAL = 2000;
	private static PROJECTILE_SPEED = 5;

	constructor(canvasWidth: number, canvasHeight: number) {
		this.canvasWidth = canvasWidth;
		this.canvasHeight = canvasHeight;
	}

	update(totalTeamScore: number, alivePlayers: Position[], difficulty: string): void {

		

		if (this.nextBossScore === 0) {
			const diffVerifiee = difficulty.toLowerCase();
            if (diffVerifiee === 'facile') this.currentInterval = 50;
            else if (diffVerifiee === 'difficile') this.currentInterval = 10;
            else this.currentInterval = 20;
            
            this.nextBossScore = this.currentInterval;
        }

        if (totalTeamScore >= this.nextBossScore && this.boss === null) {
            this.spawnBoss();
            this.bossapparition++;
            
            this.currentInterval = Math.floor(this.currentInterval * 0.85); 
            const diffVerifiee = difficulty.toLowerCase();
            const limiteMinimum = diffVerifiee === 'difficile' ? 5 : 15;
			/*
            if (this.currentInterval < limiteMinimum) {
                this.currentInterval = limiteMinimum;
            }
				*/

            this.nextBossScore = totalTeamScore + this.currentInterval;
        }

		if (this.boss === null) return;

		this.boss.move();
		this.tryShoot(alivePlayers);
		this.moveProjectiles();
	}

	hit(): boolean {
		if (this.boss === null) return false;
		this.bossHp -= 1;
		if (this.bossHp <= 0) {
			this.boss = null;
			this.projectiles = [];	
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
		this.nextBossScore = 0; 
        this.currentInterval = 0;
		this.bossapparition = 0;
		this.projectiles = [];
		this.lastShotTime = 0;
	}

	private spawnBoss(): void {
		this.boss = new Boss(1920, this.canvasHeight / 2, 250, 250, false);
		this.boss.pos.x = 1600;
		this.bossHp = BOSS_MAX_HP;
	}
	private tryShoot(alivePlayers: Position[]): void {
		if (alivePlayers.length === 0) return;
		const now = Date.now();
		if (now - this.lastShotTime < BossManager.SHOOT_INTERVAL) return;
		this.lastShotTime = now;
		const originX = this.boss!.pos.x + this.boss!.width / 2;
		const originY = this.boss!.pos.y + this.boss!.height / 2;
		let closest = alivePlayers[0];
		let minDist = Infinity;
		for (const p of alivePlayers) {
			const d = (p.x - originX) ** 2 + (p.y - originY) ** 2;
			if (d < minDist) {
				minDist = d;
				closest = p;
			}
		}

		const dx = closest.x - originX;
		const dy = closest.y - originY;
		const len = Math.sqrt(dx * dx + dy * dy);
		if (len === 0) return;

		this.projectiles.push({
			id: `${this.projectileIdCounter++}`,
			pos: { x: originX - 15, y: originY - 15 },
			vx: dx / len,
			vy: dy / len,
			speed: BossManager.PROJECTILE_SPEED,
			width: 30,
			height: 30,
			bounce: false,
			homing: false,
			cost: 0,
		});
	}

	private moveProjectiles(): void {
		for (const p of this.projectiles) {
			p.pos.x += p.vx * p.speed;
			p.pos.y += p.vy * p.speed;
		}
		this.projectiles = this.projectiles.filter(
			p =>
				p.pos.x >= 0 &&
				p.pos.x <= this.canvasWidth &&
				p.pos.y >= 0 &&
				p.pos.y <= this.canvasHeight
		);
	}
	getProjectiles(): EnemyProjectile[] {
		return this.projectiles;
	}

	removeProjectile(id: string): void {
		this.projectiles = this.projectiles.filter(p => p.id !== id);
	}

	public setProjectiles(newProjectiles: EnemyProjectile[]): void {
		this.projectiles = newProjectiles;
	}
}
