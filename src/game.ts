import { io } from 'socket.io-client';
import type { GameState } from '../server/types';
import { images } from './data/images';
import { renderScore } from './data/RenderScore';
import { gokuSprites, choisirSpriteGoku } from './data/gokuSprites';
import { choisirSpriteVegeta } from './data/vegetaSprites';
import type { PlayerStat } from '../common/PlayerStat';
import { renderGameOver } from './client/render';
import type { Position } from '../common/Position.ts';

export function startGame(canvas: HTMLCanvasElement,pseudo: string,difficulté: string): void {
	canvas.width = 1920;
	canvas.height = 914;
	let isGameOver = false;
	let finalStats: any = null;
	//Init
	const socket = io(window.location.hostname + ':8080');
	const context = canvas.getContext('2d')!;

	let serverState: GameState = {
		enemies: [],
		scores: {},
		players: {},
		projectiles: [],
		boss: null,
		enemyProjectiles: [],
		dragonBalls: [],
	};
	let myId: string;

	socket.on('connect', () => {
		console.log('Connecté au serveur !');
		socket.emit('player:join', { pseudo: pseudo, difficulte: difficulté });
	});

	socket.on('game:state', (state: GameState) => {
		serverState = state;
	});

	socket.on('game:init', (data: { state: GameState; myId: string }) => {
		serverState = data.state;
		myId = data.myId;
		console.log(myId);
		console.log(Object.keys(data.state.players));
		requestAnimationFrame(render);
	});

	socket.on('game:over', stats => {
		isGameOver = true;
		finalStats = stats;
	});

	socket.on('game:restarted', () => {
		isGameOver = false;
		finalStats = null;
		requestAnimationFrame(render);
	});

	//Fonctions affichages

	function render(): void {
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.drawImage(images.background, 0, 0, canvas.width, canvas.height);
		if (isGameOver && finalStats) {
			renderGameOver(context, canvas, finalStats, images);
			return;
		}
		for (const db of serverState.dragonBalls) {
			context.drawImage(images.dragonBall, db.pos.x, db.pos.y, 100, 100);
		}

		for (const ennemy of serverState.enemies) {
			context.drawImage(images.saibaman, ennemy.pos.x, ennemy.pos.y, 60, 60);
		}

		if (serverState.boss) {
			const boss = serverState.boss;
			context.drawImage(
				images.friezer,
				boss.pos.x,
				boss.pos.y,
				boss.width,
				boss.height
			);
		}
		for (const proj of serverState.enemyProjectiles) {
			const cx = proj.pos.x + proj.width / 2;
			const cy = proj.pos.y + proj.height / 2;
			context.fillStyle = '#cc00ff';
			context.beginPath();
			context.arc(cx, cy, proj.width / 2, 0, Math.PI * 2);
			context.fill();
			context.fillStyle = '#ffffff';
			context.beginPath();
			context.arc(cx, cy, proj.width / 4, 0, Math.PI * 2);
			context.fill();
		}
		for (const proj of serverState.projectiles) {
			// pareil qu avec les ennemis
			context.drawImage(images.projectile, proj.pos.x, proj.pos.y, 60, 60);
		}

		for (const [id, pos] of Object.entries(serverState.players)) {
			if (pos.lives <= 0) {
				if (id === myId) {
					context.fillStyle = 'red';
					context.font = 'bold 30px Arial';
					context.textAlign = 'center';
				}
			}

			if (pos.character === 'goku' && pos.lives != 0) {
				const sprite = choisirSpriteGoku(pos); // en fonction de la pos on choisit limage quon dessine
				context.drawImage(
					images.gokuSprites,
					sprite.sx,
					sprite.sy,
					sprite.width,
					sprite.height,
					pos.x,
					pos.y,
					sprite.width + 50,
					sprite.height + 50
				);
				context.drawImage(images.gokuIcon, 5, 5, 100, 100);
			} else if (pos.lives != 0) {
				const sprite = choisirSpriteVegeta(pos);

				context.drawImage(
					images.vegetaSprites,
					sprite.sx,
					sprite.sy,
					sprite.width,
					sprite.height,
					pos.x,
					pos.y,
					sprite.width + 50,
					sprite.height + 50
				);
				context.drawImage(images.vegetaIcon, 105, 5, 100, 100);
			}
			if (pos.isSuperSaiyan) context.restore();
			if (id === myId) {
				renderLives(pos);
				renderKi(pos);
			}
		}
		// affiche le  score
		const score = serverState.scores[myId] || 0;
		renderScore(context, score, canvas.width / 2 + 75, 20);
		requestAnimationFrame(render);
	}

	function renderLives(player: PlayerStat): void {
		const heartSize = 40;
		const margin = 10;

		for (let i = 0; i < 5; i++) {
			if (i < player.lives && images.heart.complete) {
				context.drawImage(
					images.heart,
					margin + 93 + i * (heartSize + margin),
					margin,
					heartSize,
					heartSize
				);
			}
		}
	}

	function renderKi(player: PlayerStat): void {
		const barWidth = 150;
		const barHeight = 20;
		const x = 112;
		const y = 45;

		context.fillStyle = '#333';
		context.fillRect(x, y, barWidth, barHeight);
		context.fillStyle = '#00BFFF';
		context.fillRect(x, y, (player.ki / player.kiMax) * barWidth, barHeight);
	}

	//Fonctions EventsListeners

	//Event Déplacements

	window.addEventListener('keydown', (e: KeyboardEvent) => {
		socket.emit('player:keydown', e.key);
	});

	window.addEventListener('keyup', (e: KeyboardEvent) => {
		socket.emit('player:keyup', e.key);
	});

	function getMousePos(e: MouseEvent) {
		// On calcule la différence entre la taille interne (1920) et la taille affichée (ex: 960)
		const ratioX = canvas.width / canvas.offsetWidth;
		const ratioY = canvas.height / canvas.offsetHeight;

		return {
			x: e.offsetX * ratioX,
			y: e.offsetY * ratioY,
		};
	}

	canvas.addEventListener('mousedown', (e: MouseEvent) => {
		if (isGameOver) {
			const rect = canvas.getBoundingClientRect();
			const scaleX = canvas.width / rect.width;
			const scaleY = canvas.height / rect.height;
			const clickX = (e.clientX - rect.left) * scaleX;
			const clickY = (e.clientY - rect.top) * scaleY;

			const btnWidth = 250;
			const btnHeight = 60;
			const btnX = canvas.width / 2 - btnWidth / 2;
			const btnY = canvas.height / 2 + 180;

			if (
				clickX >= btnX &&
				clickX <= btnX + btnWidth &&
				clickY >= btnY &&
				clickY <= btnY + btnHeight
			) {
				// On dit juste au serveur qu'on veut rejouer. Le serveur s'occupera du reste !
				socket.emit('game:restart');
			}
		} else {
			const pos = getMousePos(e);
			socket.emit('player:mousedown', { x: pos.x, y: pos.y });
		}
	});

	canvas.addEventListener('mouseup', () => {
		socket.emit('player:mouseup');
	});

	canvas.addEventListener('mousemove', (e: MouseEvent) => {
		const pos = getMousePos(e);
		socket.emit('player:mousemove', { x: pos.x, y: pos.y });
	});

	//Event Attaque

	window.addEventListener('keypress', (e: KeyboardEvent) => {
		if (e.key !== ' ') return;

		const myPlayer = serverState.players[socket.id!];

		socket.emit('player:shoot', {
			pos: {
				x: myPlayer.x + myPlayer.width,
				y: myPlayer.y + myPlayer.height / 2 - 30, // 30 = moitié des 60px du kikoha
			},
			vx: 1,
			vy: 0,
			speed: 8,
			width: 60,
			height: 60,
		});
	});

	//Event Load

	images.goku.addEventListener('load', () => {
		requestAnimationFrame(render);
	});

	//Fonctions auxilaires

	//Main Code
	if (images.goku.complete) {
		requestAnimationFrame(render);
	}
}
