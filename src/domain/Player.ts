import type { PlayerStat } from '../../common/PlayerStat.ts';
import { Projectile } from './Projectile.ts';

export class Player {
	public stat: PlayerStat;
	private canvasHeight: number;
	private canvasWidth: number;
	private ModeSouris: boolean = false;
	public character: string;
	public pseudo: String = 'Inconnue';
	public startTime: number;
	public initialLives: number = 3;
	public vieinitial:number = 3;
	public ennemieKilled: number = 0;
	public dragonBallCount: number = 0;
	public isSuperSaiyan: boolean = false;
	private ssjTimeout: NodeJS.Timeout | null = null;
	public transformationAt: number = 0;
	public kamehamehaKills: number = 0;
    public isKamehameha: boolean = false;
    public kamehamehaAt: number = 0;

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
			kiMax: 100,
		};

		this.startTime = Date.now();
	}

	move(): void {
		// gere le dep de la souris
		const currentSpeed = this.isSuperSaiyan
			? this.stat.speed * 1.5
			: this.stat.speed;

		if (this.ModeSouris) {
			const dx = this.stat.targetX - this.stat.x;
			const dy = this.stat.targetY - this.stat.y;
			const distance = Math.sqrt(dx * dx + dy * dy);

			if (distance > currentSpeed) {
				this.stat.x += (dx / distance) * currentSpeed;
				this.stat.y += (dy / distance) * currentSpeed;
			} else {
				this.stat.x = this.stat.targetX;
				this.stat.y = this.stat.targetY;
			}
		} else {
			// Déplacement clavier
			this.stat.x += this.stat.vx * currentSpeed;
			this.stat.y += this.stat.vy * currentSpeed;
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
	collectDragonBall(): void {
		this.dragonBallCount++;
		if (this.dragonBallCount >= 3 && !this.isSuperSaiyan) {
			this.transformSSJ();
		}
	}
	private transformSSJ(): void {
		this.isSuperSaiyan = true;
		this.transformationAt = Date.now();
		this.dragonBallCount = 0;
		this.ssjTimeout = setTimeout(() => {
			this.isSuperSaiyan = false;
			this.transformationAt = 0;
		}, 15000);
	}

	regenKi(): void {
		const regen = this.isSuperSaiyan ? 1.5 : 0.5;
		if (this.stat.ki + regen < this.stat.kiMax) {
			this.stat.ki += regen;
		}
	}

	public reset(): void {
		this.stat.lives = this.initialLives;
		this.stat.ki = this.stat.kiMax;

		this.stat.x = 0;
		this.stat.y = this.canvasHeight / 2;

		this.startTime = Date.now();
		this.ennemieKilled = 0;
		this.kamehamehaKills = 0;
		this.isSuperSaiyan = false;
	}
	get position(): any {
		return {
			...this.stat,
			isSuperSaiyan: this.isSuperSaiyan,
			dragonBallCount: this.dragonBallCount,
			transformationAt: this.transformationAt,
			isKamehameha: this.isKamehameha,
            kamehamehaAt: this.kamehamehaAt,
            kamehamehaKills: this.kamehamehaKills
		};
	}


	activateKamehameha(): boolean {
        if (this.stat.ki >= 80 && this.kamehamehaKills >= 20 && !this.isKamehameha) {
            this.stat.ki -= 80;
            this.kamehamehaKills = 0;
            this.isKamehameha = true;
            this.kamehamehaAt = Date.now();
            return true;
        }
        return false;
    }


	endKamehameha(): void {
        this.isKamehameha = false;
        this.kamehamehaAt = 0;
    }
}
