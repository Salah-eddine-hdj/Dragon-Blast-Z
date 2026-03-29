import http from 'http';
import { Server } from 'socket.io';
import type { ProjectileStat } from '../common/ProjectileStat.ts';
import type { EnemyState, GameState } from './types';
import { Player } from '../src/domain/Player.ts';
import type { Hitbox } from '../common/Hitbox.ts';
import { BossManager } from './BossManager.ts';
import type { Position } from '../common/Position.ts';

const ENEMY_SPEED = 2;
const PORT = process.env.PORT || '8080';
const CANVAS_WIDTH = 1920; //pour gerer le probleme des hitbox mieux que davoir les valeurs en durs
const CANVAS_HEIGHT = 914;

const httpServer = http.createServer();
const io = new Server(httpServer, { cors: { origin: '*' } });

let startTime = Date.now();
let isGameOver = false;

const gameState: GameState = {
	enemies: [],
	scores: {},
	players: {},
	projectiles: [],
	boss: null,
	enemyProjectiles: [],
};

const bossManager = new BossManager(CANVAS_WIDTH, CANVAS_HEIGHT);
let enemyIdCounter = 0;
let projectileIdCounter = 0;
const players = new Map<string, Player>();

//fonction de spawn de game .ts
setInterval(() => {
	if (players.size === 0) {
		gameState.enemies = [];
		return;
	}

	if (Date.now() - startTime < 3000) {
		return;
	}

	if (gameState.enemies.length >= 20) return;
	gameState.enemies.push({
		id: `${enemyIdCounter++}`,
		pos: {
			x: CANVAS_WIDTH,
			y: Math.floor(Math.random() * (CANVAS_HEIGHT - 80)),
		},
		width: 60,
		height: 60,
	});
}, 2000);

// --- Boucle de jeu 60fps ---
setInterval(() => {
	// Calcul du score total équipe → mise à jour du boss (spawn + déplacement)
	const totalTeamScore = Object.values(gameState.scores).reduce(
		(sum, s) => sum + s,
		0
	);
	const alivePlayers = getAlivePlayers();
	bossManager.update(totalTeamScore, alivePlayers);
	gameState.boss = bossManager.getState();
	gameState.enemyProjectiles = bossManager.getProjectiles();
	players.forEach((player, id) => {
		if (!player.isDead()) {
			player.move();
			//boss.move();
			player.regenKi();
		}
		gameState.players[id] = { ...player.position, character: player.character };
	});
	for (const enemy of gameState.enemies) enemy.pos.x -= ENEMY_SPEED;

	for (const proj of gameState.projectiles) {
		proj.pos.x += proj.vx * proj.speed;
		proj.pos.y += proj.vy * proj.speed;
	}

	// Collisions projectile -> ennemi
	for (const proj of gameState.projectiles) {
		for (const enemy of gameState.enemies) {
			const hbEnnemy = getEnemyHitbox(enemy);
			//const hbPlayer = getEnemyHitbox();

			const hit =
				proj.pos.x < hbEnnemy.pos.x + hbEnnemy.width &&
				proj.pos.x + proj.width > hbEnnemy.pos.x &&
				proj.pos.y < hbEnnemy.pos.y + hbEnnemy.height &&
				proj.pos.y + proj.height > hbEnnemy.pos.y;

			if (hit) {
				gameState.enemies = gameState.enemies.filter(e => e.id !== enemy.id);

				gameState.scores[proj.ownerId] =
					(gameState.scores[proj.ownerId] || 0) + 1;
				const tireur = players.get(proj.ownerId);
				if (tireur) {
					tireur.ennemieKilled += 1;
				}
				gameState.projectiles = gameState.projectiles.filter(
					p => p.id !== proj.id
				);

				break;
			}
		}
	}
	// Collisions projectile -> boss
	if (bossManager.isAlive()) {
		for (const proj of gameState.projectiles) {
			const projHb: Hitbox = {
				pos: proj.pos,
				width: proj.width,
				height: proj.height,
			};
			if (bossManager.collidesWithHitbox(projHb)) {
				gameState.projectiles = gameState.projectiles.filter(
					p => p.id !== proj.id
				);
				const killed = bossManager.hit();
				if (killed) {
					gameState.scores[proj.ownerId] =
						(gameState.scores[proj.ownerId] || 0) + 5;
					console.log('[Boss] Vaincu !');
				}
				break;
			}
		}
	}
	for (const bProj of bossManager.getProjectiles()) {
		for (const [, player] of players) {
			if (player.isDead()) continue;
			const pPos = player.position;
			const hit =
				bProj.pos.x < pPos.x + pPos.width &&
				bProj.pos.x + bProj.width > pPos.x &&
				bProj.pos.y < pPos.y + pPos.height &&
				bProj.pos.y + bProj.height > pPos.y;
			if (hit) {
				player.takeHit();
				bossManager.removeProjectile(bProj.id);
				break;
			}
		}
	}

	gameState.enemies = gameState.enemies.filter(enemy => {
		const hbEnnemy = getEnemyHitbox(enemy);
		let isEnemyAlive = true;

		if (enemy.pos.x + enemy.width <= 0) {
			// L'ennemi sort de l'écran : on tape tous les joueurs VIVANTS
			players.forEach(player => {
				if (!player.isDead()) {
					player.takeHit();
				}
			});
			return false;
		}

		//  Collision avec les joueurs
		players.forEach((player, socketId) => {
			// Si le joueur est déjà mort ou que l'ennemi vient d'exploser, on passe au suivant
			if (player.isDead() || !isEnemyAlive) return;

			const pPos = player.position;

			// Vérification de la collision
			const hitPlayer =
				pPos.x < hbEnnemy.pos.x + hbEnnemy.width &&
				pPos.x + pPos.width > hbEnnemy.pos.x &&
				pPos.y < hbEnnemy.pos.y + hbEnnemy.height &&
				pPos.y + pPos.height > hbEnnemy.pos.y;

			if (hitPlayer) {
				// Le joueur perd une vie
				player.takeHit();
				isEnemyAlive = false;
			}
		});

		// On conserve l'ennemi dans le tableau uniquement s'il est encore en vie
		return isEnemyAlive;
	});

	// Nettoyage hors canvas

	function gameOver(player: Player, socketId: string) {
		// Calcul du temps survécu en secondes
		const survivalTimeSeconds = Math.floor(
			(Date.now() - player.startTime) / 1000
		);

		const finalScore = player.ennemieKilled * 100 + survivalTimeSeconds * 10;

		io.to(socketId).emit('game:over', {
			survivalTime: survivalTimeSeconds,
			enemiesDefeated: player.ennemieKilled,
			score: finalScore,
		});
	}

	gameState.enemies = gameState.enemies.filter(e => {
		if (e.pos.x + e.width <= 0) {
			players.forEach((player, id) => {
				player.takeHit();
				if (player.isDead()) {
					gameOver(player, id);
				}
			});
			return false;
		}
		return true;
	});

	gameState.projectiles = gameState.projectiles.filter(
		p => p.pos.x >= 0 && p.pos.x <= CANVAS_WIDTH
	);

	let allDead = true;
	let totalTeamKills = 0;

	players.forEach(player => {
		if (!player.isDead()) {
			allDead = false; // Au moins un joueur est encore en vie !
		}
		totalTeamKills += player.ennemieKilled; // On additionne les kills
	});

	// Si tt le monde est mort et qu'on n'a pas encore envoyé l'écran de fin
	if (allDead && players.size > 0 && !isGameOver) {
		isGameOver = true;

		const survivalTimeSeconds = Math.floor((Date.now() - startTime) / 1000);
		const finalTeamScore = totalTeamKills * 100 + survivalTimeSeconds * 10;

		io.emit('game:over', {
			survivalTime: survivalTimeSeconds,
			enemiesDefeated: totalTeamKills,
			score: finalTeamScore,
		});
	}

	io.emit('game:state', gameState);
}, 1000 / 60);

// --- Connexions ---
io.on('connection', socket => {
	console.log(`Nouvelle connexion : ${socket.id}`);
	const estPremierJoueur = players.size === 0;
	const character = estPremierJoueur ? 'goku' : 'vegeta';
	const newPlayer = new Player(CANVAS_HEIGHT, CANVAS_WIDTH, character);
	newPlayer.character = character;
	players.set(socket.id, newPlayer);

	gameState.scores[socket.id] = 0;
	gameState.players[socket.id] = {
		...newPlayer.position,
		character: newPlayer.character,
	};

	socket.emit('game:init', {
		state: gameState,
		myId: socket.id,
	});

	socket.on('player:keydown', (key: string) => {
		const player = players.get(socket.id);
		if (player && !player.isDead()) {
			player.setDirection(key, true);
		}
	});

	socket.on('player:keyup', (key: string) => {
		players.get(socket.id)?.setDirection(key, false);
	});

	socket.on('player:mousedown', (data: { x: number; y: number }) => {
		const player = players.get(socket.id);
		if (player) {
			player.resetTarget();
			player.metModeSouris();
			player.setPositionCible(data.x, data.y);
		}
	});

	socket.on('player:mouseup', () => {
		const player = players.get(socket.id);
		if (player) {
			player.resetTarget();
			player.enleveModeSouris();
		}
	});

	socket.on('player:mousemove', (data: { x: number; y: number }) => {
		const player = players.get(socket.id);
		if (player && player.getIsMouseMode) {
			player.setPositionCible(data.x, data.y);
		}
	});

	socket.on('player:shoot', (proj: ProjectileStat) => {
		const player = players.get(socket.id);

		if (!player?.useKi(20)) return;

		gameState.projectiles.push({
			...proj,
			id: `${projectileIdCounter++}`,
			ownerId: socket.id,
		});
	});

	socket.on('disconnect', () => {
		players.delete(socket.id);
		delete gameState.players[socket.id];
		delete gameState.scores[socket.id];
		console.log(`Déconnexion : ${socket.id}`);
		if (players.size === 0) {
			gameState.enemies = [];
			gameState.projectiles = [];
		}
	});

	socket.on('game:restart', () => {
		// 1. On réinitialise TOUS les joueurs connectés
		players.forEach(player => {
			player.reset();
		});

		// 2. On nettoie la carte
		gameState.enemies = [];
		gameState.projectiles = [];
		bossManager.reset();
		gameState.boss = null;
		gameState.enemyProjectiles = [];

		startTime = Date.now();
		isGameOver = false;

		io.emit('game:restarted');
	});
});

httpServer.listen(PORT, () => {
	console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

function getEnemyHitbox(enemy: EnemyState): Hitbox {
	const padding = 8;
	return {
		pos: { x: enemy.pos.x + padding, y: enemy.pos.y + padding },
		width: enemy.width - padding * 2,
		height: enemy.height - padding * 2,
	};
}

function getAlivePlayers(): Position[] {
	const positions: Position[] = [];
	players.forEach(player => {
		if (!player.isDead()) {
			positions.push({
				x: player.position.x + player.position.width / 2,
				y: player.position.y + player.position.height / 2,
			});
		}
	});
	return positions;
}
