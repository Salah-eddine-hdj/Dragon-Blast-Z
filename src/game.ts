import { io } from 'socket.io-client';
import type { GameState } from '../server/types';

export function startGame(canvas: HTMLCanvasElement): void {
	//Init
	const socket = io('http://localhost:8080');
	const context = canvas.getContext('2d')!;

	//Déclaration et affectations constantes images

	const gokuImage = new Image();
	gokuImage.src = 'images/goku/move/move_right.png';

	const backgroundImg = new Image();
	backgroundImg.src = 'images/background/b2.png';

	const saibaman = new Image();
	saibaman.src = 'images/saibaman.png';

	const heartImage = new Image();
	heartImage.src = 'images/coeur.png';

	const gokuIcon = new Image();
	gokuIcon.src = 'images/goku/Goku_pfp.png';

	const gokuProjectile = new Image();
	gokuProjectile.src = 'images/goku/attack/kikoha.png';

	let serverState: GameState = {
		enemies: [],
		scores: {},
		players: {},
		projectiles: [],
	};

	socket.on('connect', () => {
		console.log('Connecté au serveur !');
	});

	socket.on('game:state', (state: GameState) => {
		serverState = state;
	});


	socket.on('game:init', (state: GameState) => {
		serverState = state;
		requestAnimationFrame(render);
	});


	//Fonctions affichages

	function render(): void {
		console.log('Players :', Object.keys(serverState.players));
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);
		context.drawImage(gokuIcon, 5, 5, 100, 100);
		for (const ennemy of serverState.enemies) {
			//au lieu de dessiner les ennemis depuis une variable local le tab avant on le fait depuis le server
			context.drawImage(
				saibaman,
				ennemy.pos.x,
				ennemy.pos.y,
				ennemy.width,
				ennemy.height
			);
		}
		for (const proj of serverState.projectiles) {
			// pareil qu avec les ennemis
			context.drawImage(gokuProjectile, proj.pos.x, proj.pos.y, 60, 60);
		}
		const playerIds = Object.keys(serverState.players); // on transforme notre map en tab pour le for

		for (const id of playerIds) {
			// On saute notre propre joueur (on va le dessiner a la fin)
			if (id === socket.id) continue;

			const autreJoueur = serverState.players[id];
			context.drawImage(
				gokuImage,
				autreJoueur.x,
				autreJoueur.y,
				autreJoueur.width,
				autreJoueur.height
			);
		}
		for (const [id, pos] of Object.entries(serverState.players)) {
            context.drawImage(gokuImage, pos.x, pos.y, pos.width, pos.height);

            if (id === socket.id) {
                renderLives(pos.lives);
            }
        }
		requestAnimationFrame(render);
	}

	function renderLives(lives: number): void {
		const heartSize = 40;
		const margin = 10;

		for (let i = 0; i < 3; i++) {
			if (i < lives && heartImage.complete) {
				context.drawImage(
					heartImage,
					margin + 93 + i * (heartSize + margin),
					margin,
					heartSize,
					heartSize
				);
			}
		}
	}

	//Fonctions EventsListeners

	//Event Déplacements

	window.addEventListener('keydown', (e: KeyboardEvent) => {
		console.log('keydown envoyé :', e.key);
        socket.emit('player:keydown', e.key);
	});

	window.addEventListener('keyup', (e: KeyboardEvent) => {
        socket.emit('player:keyup', e.key);
	});

	/*

	canvas.addEventListener('mousedown', (e: MouseEvent) => {
		player.resetTarget();
		player.metModeSouris();
		player.setPositionCible(e.offsetX, e.offsetY);
	});

	canvas.addEventListener('mouseup', () => {
		player.resetTarget();
		player.enleveModeSouris();
	});

	

	canvas.addEventListener('mousemove', (e: MouseEvent) => {
		if (!player.getIsMouseMode) return;
		player.setPositionCible(e.offsetX, e.offsetY);
	});

	*/

	//Event Attaque

	window.addEventListener('keypress', (e: KeyboardEvent) => {
		if (e.key !== ' ') return;
        const myPlayer = serverState.players[socket.id!];
		socket.emit('player:shoot', {
            pos: { x: myPlayer.x + myPlayer.width, y: myPlayer.y + myPlayer.height / 2 },
            vx: 1,
            vy: 0,
            speed: 8,
            width: 60,
            height: 60,
        });

	});

	//Event Load

	gokuImage.addEventListener('load', () => {
		requestAnimationFrame(render);
	});

	
	//Fonctions auxilaires

	//Enemies
	/*
	const enemies: Enemy[] = []; // on met nos ennemis dans un tableau pour stocker tout leur position etc
	let spawnRate = 2000; // on changera cette valeur en
	// 	fonction de la difficulter par la suite

	//Projectiles
	let projectiles: Projectile[] = []; //Projectiles dans un tab

	setInterval(() => {
		player.move();
		for (const ennemy of enemies) {
			ennemy.move();
		}
		for (const proj of projectiles) {
			proj.move();
		}
		enemies.splice(0, enemies.length, ...enemies.filter(e => !e.outField())); //... permet de "return les elements du tab"
		//console.log(enemies);
		console.log(projectiles);
	}, 1000 / 60);

	setInterval(() => {
		// tout les 2 secondes on ajoute a notre tableau un nouveau saibaman
		const randomY = Math.floor(Math.random() * (canvas.height - 80)); // canvas height représente le max possible
		if (enemies.length < 20) {
			enemies.push(
				new Enemy(canvas.width, randomY, saibaman.width, saibaman.height)
			);
		}
	}, spawnRate);
*/

	//Main Code
	if (gokuImage.complete) {
		requestAnimationFrame(render);
	}
}
