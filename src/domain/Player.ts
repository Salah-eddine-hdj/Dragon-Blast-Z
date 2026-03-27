import type { PlayerStat } from '../../common/PlayerStat.ts';
import { Projectile } from './Projectile.ts';

export class Player {
	private stat: PlayerStat;
	private canvasHeight: number;
	private canvasWidth: number;
	private ModeSouris: boolean = false;
	public character: string;
	public startTime: number;
	public ennemieKilled: number = 0;

	public constructor(
		canvasHeight: number,
		canvasWidth: number,
		character: 'goku' | 'vegeta'
	) {
		this.character = character;
		this.canvasHeight = canvasHeight;
		this.canvasWidth = canvasWidth;
		this.stat = {
			x: 0,
			y: canvasHeight / 2,
			speed: 5,
			width: 80,
			height: 100,
			vx: 0,
			vy: 0,
			lives: 3,
			targetX: 0,
			targetY: canvasHeight / 2,
			ki: 100,
			kiMax: 100
		};

		this.startTime = Date.now();
	}

	move(): void {
		// gere le dep de la souris

		if (this.ModeSouris) {
			const dx = this.stat.targetX - this.stat.x;
			const dy = this.stat.targetY - this.stat.y;
			const distance = Math.sqrt(dx * dx + dy * dy);

			if (distance > this.stat.speed) {
				this.stat.x += (dx / distance) * this.stat.speed;
				this.stat.y += (dy / distance) * this.stat.speed;
			} else {
				this.stat.x = this.stat.targetX;
				this.stat.y = this.stat.targetY;
			}
		} else {
			// Déplacement clavier
			this.stat.x += this.stat.vx * this.stat.speed;
			this.stat.y += this.stat.vy * this.stat.speed;
		}

		this.stat.x = Math.max(
			0,
			Math.min(this.stat.x, this.canvasWidth - this.stat.width)
		);
		this.stat.y = Math.max(
			0,
			Math.min(this.stat.y, this.canvasHeight - this.stat.height)
		);
	}

	takeHit(): void {
		this.stat.lives -= 1;
	}

	isDead(): boolean {
		return this.stat.lives <= 0;
	}

	setDirection(key: String, active: boolean): void {
		this.ModeSouris = false; // on enleve le mode souris des quon urilise le clavier
		switch (key) {
			case 'd':
				this.stat.vx = active ? 1 : 0;
				break;

			case 'q':
				this.stat.vx = active ? -1 : 0;
				break;
			case 's':
				this.stat.vy = active ? 1 : 0;
				break;

			case 'z':
				this.stat.vy = active ? -1 : 0;
				break;
		}
	}

	attack(key: string, width: number, height: number) {
		if (key === ' ') {
			const proj = new Projectile(this.stat.x, this.stat.y, width, height, 1);
			return proj;
		}
		return null;
	}

	get position(): PlayerStat {
		return this.stat;
	}

	setCharacter(name: string) {
		this.character = name;
	}

	get getCharacter(): string {
		return this.character;
	}

	setPositionCible(x: number, y: number): void {
		this.ModeSouris = true;

		this.stat.targetX = Math.max(
			0,
			Math.min(x, this.canvasWidth - this.stat.width)
		);
		this.stat.targetY = Math.max(
			0,
			Math.min(y, this.canvasHeight - this.stat.height)
		);
	}

	metModeSouris(): void {
		this.ModeSouris = true;
	}

	get getIsMouseMode(): boolean {
		return this.ModeSouris;
	}

	enleveModeSouris(): void {
		this.ModeSouris = false;
	}

	resetTarget(): void {
		this.stat.targetX = this.stat.x;
		this.stat.targetY = this.stat.y;
	}

	useKi(cout: number): boolean {
		if (cout < this.stat.ki) {
			this.stat.ki -= cout;
			return true;
		}
		return false;
	}

	regenKi(): void {
		if (this.stat.ki + 0.5 < this.stat.kiMax) {
			this.stat.ki += 0.5;
		}
	}


    public reset(): void {
        this.stat.lives = 3; 
        this.stat.ki = this.stat.kiMax; 
        
        this.stat.x = 0;
        this.stat.y = this.canvasHeight / 2;
        
        this.startTime = Date.now();
        this.ennemieKilled = 0;
    }
}
