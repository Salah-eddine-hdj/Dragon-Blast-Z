import type { EnemyState, GameState } from './types.ts';
import type { Hitbox } from '../common/Hitbox.ts';
import type { Player } from '../src/domain/Player.ts';
import type { BossManager } from './BossManager.ts';

export function getEnemyHitbox(enemy: EnemyState): Hitbox {
	const padding = 8;
	return {
		pos: { x: enemy.pos.x + padding, y: enemy.pos.y + padding },
		width: enemy.width - padding * 2,
		height: enemy.height - padding * 2,
	};
}

export function hitboxOverlap(a: Hitbox, b: Hitbox): boolean {
	return (
		a.pos.x < b.pos.x + b.width &&
		a.pos.x + a.width > b.pos.x &&
		a.pos.y < b.pos.y + b.height &&
		a.pos.y + a.height > b.pos.y
	);
}

export function handleProjectileVsEnemies(
	gameState: GameState,
	players: Map<string, Player>
): void {
	for (const proj of gameState.projectiles) {
		for (const enemy of gameState.enemies) {
			const projHb: Hitbox = {
				pos: proj.pos,
				width: proj.width,
				height: proj.height,
			};
			if (!hitboxOverlap(projHb, getEnemyHitbox(enemy))) continue;

			gameState.enemies = gameState.enemies.filter(e => e.id !== enemy.id);
			gameState.projectiles = gameState.projectiles.filter(
				p => p.id !== proj.id
			);
			gameState.scores[proj.ownerId] =
				(gameState.scores[proj.ownerId] || 0) + 1;

			const tireur = players.get(proj.ownerId);
            if (tireur) {
                tireur.ennemieKilled += 1;
                if (tireur.kamehamehaKills < 20) {
                    tireur.kamehamehaKills += 1;
                }
            }
            break;
		}
	}
}

export function handleProjectileVsBoss(
	gameState: GameState,
	bossManager: BossManager
): void {
	if (!bossManager.isAlive()) return;

	for (const proj of gameState.projectiles) {
		const projHb: Hitbox = {
			pos: proj.pos,
			width: proj.width,
			height: proj.height,
		};
		if (!bossManager.collidesWithHitbox(projHb)) continue;

		gameState.projectiles = gameState.projectiles.filter(p => p.id !== proj.id);
		const killed = bossManager.hit();
		if (killed) {
			gameState.scores[proj.ownerId] =
				(gameState.scores[proj.ownerId] || 0) + 5;
			console.log('[Boss] Vaincu !');
		}
		break;
	}
}

export function handleBossProjectilesVsPlayers(
	bossManager: BossManager,
	players: Map<string, Player>
): void {
	for (const bProj of bossManager.getProjectiles()) {
		for (const [, player] of players) {
			if (player.isDead()) continue;
			const pPos = player.position;
			const bpHb: Hitbox = {
				pos: bProj.pos,
				width: bProj.width,
				height: bProj.height,
			};
			const playerHb: Hitbox = {
				pos: { x: pPos.x, y: pPos.y },
				width: pPos.width,
				height: pPos.height,
			};
			if (!hitboxOverlap(bpHb, playerHb)) continue;

			player.takeHit();
			bossManager.removeProjectile(bProj.id);
			break;
		}
	}
}

export function handleEnemiesVsPlayers(
	gameState: GameState,
	players: Map<string, Player>
): void {
	gameState.enemies = gameState.enemies.filter(enemy => {
		const hbEnemy = getEnemyHitbox(enemy);
		if (enemy.pos.x + enemy.width <= 0) {
			players.forEach(player => {
				if (!player.isDead()) player.takeHit();
			});
			return false;
		}
		for (const [, player] of players) {
			if (player.isDead()) continue;
			const pPos = player.position;
			const playerHb: Hitbox = {
				pos: { x: pPos.x, y: pPos.y },
				width: pPos.width,
				height: pPos.height,
			};
			if (hitboxOverlap(playerHb, hbEnemy)) {
				player.takeHit();
				return false;
			}
		}
		return true;
	});
}

export function handleDragonBallCollisions(
	gameState: GameState,
	players: Map<string, Player>
): void {
	gameState.dragonBalls = gameState.dragonBalls.filter(db => {
		let picked = false;

		for (const [, player] of players) {
			if (player.isDead()) continue;

			const pPos = player.position;
			const playerHb: Hitbox = {
				pos: { x: pPos.x, y: pPos.y },
				width: pPos.width,
				height: pPos.height,
			};
			const dbHb: Hitbox = { pos: db.pos, width: 40, height: 40 };

			if (hitboxOverlap(playerHb, dbHb)) {
				player.collectDragonBall();
				picked = true;
				break;
			}
		}
		return !picked;
	});
}
