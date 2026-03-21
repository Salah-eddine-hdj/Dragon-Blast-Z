import http from 'http';
import { Server } from 'socket.io';
import type { PlayerStat } from '../common/PlayerStat.ts';
import type { ProjectileStat } from '../common/ProjectileStat.ts';
import type { EnemyState, ProjectileState, GameState } from './types';
import  { Player } from '../src/domain/Player.ts';

const ENEMY_SPEED = 2;
const PORT = process.env.PORT || '8080';

const httpServer = http.createServer();
const io = new Server(httpServer, { cors: { origin: '*' } });

const gameState: GameState = {
	enemies: [],
	scores: {},
	players: {},
	projectiles: [],
};

let enemyIdCounter = 0;
let projectileIdCounter = 0;
const players = new Map<string, Player>();

//fonction de spawn de game .ts
setInterval(() => {
	if (gameState.enemies.length >= 20) return;
	gameState.enemies.push({
		id: `${enemyIdCounter++}`,
		pos: { x: 1024, y: Math.floor(Math.random() * (572 - 80)) },
		width: 1640,
		height: 664, //probleme avec les saibamans qui apparaisent minucules dont know why
	});
}, 2000);

// --- Boucle de jeu 60fps ---
setInterval(() => {

	players.forEach((player, id) => {
        player.move();
        gameState.players[id] = player.position;
    });
    
    console.log('Players dans gameState serveur:', Object.keys(gameState.players));
	for (const enemy of gameState.enemies) enemy.pos.x -= ENEMY_SPEED;

	for (const proj of gameState.projectiles) {
		proj.pos.x += proj.vx * proj.speed;
		proj.pos.y += proj.vy * proj.speed;
	}

	// Collisions projectile -> ennemi
	for (const proj of gameState.projectiles) {
		for (const enemy of gameState.enemies) {
			const hit =
				proj.pos.x < enemy.pos.x + enemy.width &&
				proj.pos.x + 10 > enemy.pos.x &&
				proj.pos.y < enemy.pos.y + enemy.height &&
				proj.pos.y + 10 > enemy.pos.y;

			if (hit) {
				gameState.enemies = gameState.enemies.filter(e => e.id !== enemy.id);
				gameState.projectiles = gameState.projectiles.filter(
					p => p.id !== proj.id
				);
				gameState.scores[proj.ownerId] =
					(gameState.scores[proj.ownerId] ?? 0) + 1;
				break;
			}
		}
	}

	// Nettoyage hors canvas
	gameState.enemies = gameState.enemies.filter(e => e.pos.x + e.width > 0);
	gameState.projectiles = gameState.projectiles.filter(
		p => p.pos.x >= 0 && p.pos.x <= 1024
	);

	io.emit('game:state', gameState);
}, 1000 / 60);

// --- Connexions ---
io.on('connection', socket => {
	console.log(`Nouvelle connexion : ${socket.id}`);

	const newPlayer = new Player(1024, 572);
	players.set(socket.id, newPlayer);
	gameState.scores[socket.id] = 0;
	

	socket.emit('game:init', gameState);


	socket.on('player:keydown', (key: string) => {
        players.get(socket.id)?.setDirection(key, true);
    });

	socket.on('player:keyup', (key: string) => {
        players.get(socket.id)?.setDirection(key, false);
    });

	socket.on('player:shoot', (proj: ProjectileStat) => {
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
	});
});

httpServer.listen(PORT, () => {
	console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
