import http from 'http';
import { Server } from 'socket.io';
import type { ProjectileStat } from '../common/ProjectileStat.ts';
import type { GameState } from './types.ts';
import { Player } from '../src/domain/Player.ts';
import { BossManager } from './BossManager.ts';
import type { Position } from '../common/Position.ts';
import Scoreboard from './ScoreBoard.ts';
import {
	handleProjectileVsEnemies,
	handleProjectileVsBoss,
	handleBossProjectilesVsPlayers,
	handleEnemiesVsPlayers,
	handleDragonBallCollisions,
} from './Colision.ts';
import { checkTeamGameOver } from './GamOver.ts';

let ennemy_speed = 2;
const PORT = process.env.PORT || '8080';
const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 914;
let difficulte = 'normal';
Scoreboard.initBDD();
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
	dragonBalls: [],
};

const bossManager = new BossManager(CANVAS_WIDTH, CANVAS_HEIGHT);
let enemyIdCounter = 0;
let projectileIdCounter = 0;
const players = new Map<string, Player>();

setInterval(() => {
	if (players.size === 0 || isGameOver) return;

	gameState.dragonBalls.push({
		id: `db${Date.now()}`,
		pos: {
			x: Math.random() * (CANVAS_WIDTH - 100) + 50,
			y: Math.random() * (CANVAS_HEIGHT - 100) + 50,
		},
		expiresAt: Date.now() + 8000, // bouge après 8 secondes si non ramassée
	});
}, 10000);

setInterval(() => {
	if (players.size === 0) {
		gameState.enemies = [];
		return;
	}
	if (Date.now() - startTime < 3000) return;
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
	players.forEach((player, id) => {
		if (!player.isDead()) {
			player.move();
			player.regenKi();
		}
		gameState.players[id] = { ...player.position, character: player.character };
	});
	gameState.dragonBalls = gameState.dragonBalls.filter(
		db => db.expiresAt > Date.now()
	);
	handleDragonBallCollisions(gameState, players);
	for (const enemy of gameState.enemies) enemy.pos.x -= ennemy_speed;
	for (const proj of gameState.projectiles) {
		proj.pos.x += proj.vx * proj.speed;
		proj.pos.y += proj.vy * proj.speed;
	}
	const totalTeamScore = Object.values(gameState.scores).reduce(
		(sum, s) => sum + s,
		0
	);
	bossManager.update(totalTeamScore, getAlivePlayers(),difficulte);
	gameState.boss = bossManager.getState();
	gameState.enemyProjectiles = bossManager.getProjectiles();
	let currentEnemyProjs = bossManager.getProjectiles();
	currentEnemyProjs.forEach(proj => {
		//pour enelver les proj de freezer quand il est mort
		proj.pos.x -= 5;
	});

	gameState.enemyProjectiles = currentEnemyProjs.filter(
		p => p.pos.x + p.width > 0
	);

	//ON enleve les gros block pour les hit et Collisions
	handleProjectileVsEnemies(gameState, players);
	handleProjectileVsBoss(gameState, bossManager);
	handleBossProjectilesVsPlayers(bossManager, players);
	handleEnemiesVsPlayers(gameState, players);

	gameState.projectiles = gameState.projectiles.filter(
		p => p.pos.x >= 0 && p.pos.x <= CANVAS_WIDTH
	);

	//Gam over quon externnalise dna sun autre file
	if (checkTeamGameOver(players, startTime, isGameOver, io)) {
		isGameOver = true;
	}

	players.forEach((player, id) => {
            const finalScore = gameState.scores[id] || 0;
            // On sauvegarde le score dans la BDD avec le pseudo
            Scoreboard.saveScore(player.pseudo as string, finalScore);
    });
	io.emit('game:state', gameState);
}, 1000 / 60);

// --- Connexions ---
io.on('connection', socket => {
	console.log(`Nouvelle connexion : ${socket.id}`);


	socket.on('player:join', (data: { pseudo: string, difficulte: string }) => {

	let difficulteAppliquee = data.difficulte;

	if (players.size === 0) {
		difficulte = data.difficulte; 
		isGameOver = false;     
        startTime = Date.now();
		
		if (data.difficulte === 'facile') ennemy_speed = 1.5;
		else if (data.difficulte === 'normal') ennemy_speed = 3; 
		else if (data.difficulte === 'difficile') ennemy_speed = 5;
	}else {
		difficulteAppliquee = difficulte;
	}

	const character = players.size === 0 ? 'goku' : 'vegeta';
	const newPlayer = new Player(CANVAS_HEIGHT, CANVAS_WIDTH, character);
	newPlayer.character = character;

	let vies = 3;
    if (data.difficulte === 'facile') vies = 5;
	else if (data.difficulte === 'difficile') vies = 1;
	
	newPlayer.stat.lives = vies;
	newPlayer.initialLives = vies;
	newPlayer.pseudo = data.pseudo;

	players.set(socket.id, newPlayer);

	gameState.scores[socket.id] = 0;
	gameState.players[socket.id] = { ...newPlayer.position, character };

	socket.emit('game:init', { state: gameState, myId: socket.id });
	});

	socket.on('player:keydown', (key: string) => {
		
		const player = players.get(socket.id);

		if (!player) return;

		if (key.toLowerCase() === 'r') {
			if (player.stat.ki >= 80 && player.kamehamehaKills >= 20 && !player.isKamehameha) {
				player.stat.ki -= 80;
				player.kamehamehaKills = 0;
				
				player.isKamehameha = true;
				player.kamehamehaAt = Date.now();

				setTimeout(() => {
					gameState.scores[socket.id] += gameState.enemies.length * 10;
					
					gameState.enemies = []; 
				}, 600);

				setTimeout(() => {
					player.isKamehameha = false;
				}, 700);
			}
    }

		if (player && !player.isDead()) player.setDirection(key, true);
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
		if (player?.getIsMouseMode) player.setPositionCible(data.x, data.y);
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

	// On demande les scores 
    socket.on('request:scores', async () => {
        const topScores = await Scoreboard.getTopScores();
        socket.emit('response:scores', topScores);
    });

	socket.on('disconnect', () => {
		players.delete(socket.id);
		delete gameState.players[socket.id];
		delete gameState.scores[socket.id];
		console.log(`Déconnexion : ${socket.id}`);
		if (players.size === 0) {
			gameState.enemies = [];
			gameState.projectiles = [];
			isGameOver = false;
			bossManager.reset();
			startTime = Date.now();
		}
	});

	socket.on('game:restart', () => {
		players.forEach(player => player.reset());
		gameState.enemies = [];
		gameState.projectiles = [];
		gameState.enemyProjectiles = [];
		gameState.dragonBalls = [];
		for (const id in gameState.scores) {
            gameState.scores[id] = 0;
        }
		gameState.boss = null;
		bossManager.reset();
		startTime = Date.now();
		isGameOver = false;
		io.emit('game:restarted');
	});
});

httpServer.listen(PORT, () => {
	console.log(`Serveur lancé sur http://localhost:${PORT}`);
});

// --- Utilitaire local ---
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
