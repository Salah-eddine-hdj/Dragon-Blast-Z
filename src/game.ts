import { io } from 'socket.io-client';
import type { GameState } from '../server/types';
import { images } from './data/images';
import { renderScore } from './data/RenderScore';
import { gokuSprites, choisirSpriteGoku } from './data/gokuSprites';
import { choisirSpriteVegeta } from './data/vegetaSprites';
import type { PlayerStat } from '../common/PlayerStat';
import { Player } from './domain/Player';

export function startGame(canvas: HTMLCanvasElement): void {
	canvas.width = 1920;
	canvas.height = 914;
	//Init
	const socket = io('http://localhost:8080');
	const context = canvas.getContext('2d')!;

	let serverState: GameState = {
		enemies: [],
		scores: {},
		players: {},
		projectiles: [],
	};
	let myId: string;

	socket.on('connect', () => {
		console.log('Connecté au serveur !');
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

	//Fonctions affichages

	function render(): void {
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(images.background, 0, 0, canvas.width, canvas.height);
		for (const ennemy of serverState.enemies) {
			//au lieu de dessiner les ennemis depuis une variable local le tab avant on le fait depuis le server
			context.drawImage(images.saibaman, ennemy.pos.x, ennemy.pos.y, 60, 60);
			if(serverState.scores[myId] >5){
				context.drawImage(images.friezer,ennemy.pos.x,canvas.height /2, 300,300)

			}
		}
		for (const proj of serverState.projectiles) {
			// pareil qu avec les ennemis
			context.drawImage(images.projectile, proj.pos.x, proj.pos.y, 60, 60);
		}

		for (const [id, pos] of Object.entries(serverState.players)) {
			if (pos.character === 'goku') {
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

			} else {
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

	function renderLives(player:PlayerStat): void {
		const heartSize = 40;
		const margin = 10;

		for (let i = 0; i < 3; i++) {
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

	function renderKi(player:PlayerStat): void {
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
            y: e.offsetY * ratioY
        };
    }

    canvas.addEventListener('mousedown', (e: MouseEvent) => {
        const pos = getMousePos(e);
        socket.emit('player:mousedown', { x: pos.x, y: pos.y });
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
