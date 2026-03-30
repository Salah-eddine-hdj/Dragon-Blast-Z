import { startGame } from './game.ts';
import { io } from 'socket.io-client';

//Restructuration pour refaire ça propre sinon c'est horrible les gars

// Ecrans des différentes parties

const ecrans = {
	mainEcran: document.querySelector('#menu-main') as HTMLElement,
	creditsEcran: document.querySelector('#menu-credit') as HTMLElement,
	scoreboardEcran: document.querySelector('#menu-scoreboard') as HTMLElement,
	newGameEcran: document.querySelector('#menu-new-game') as HTMLElement,
	joinGameEcran: document.querySelector('#menu-join-game') as HTMLElement,
};

//Buttons

const buttons = document.querySelectorAll('button') as NodeListOf<HTMLElement>;

const canvas = document.querySelector('.gameCanvas')! as HTMLCanvasElement;

let gameStarted = false;

//Fonctions auxiliaires

function showScreen(screenName: keyof typeof ecrans) {
	//keyof pour les clés (mainEcran...)
	Object.values(ecrans).forEach(ecran => {
		// typeof pour HTMLElement
		ecran.classList.remove('active');
	});
	ecrans[screenName].classList.add('active');
}

// gestion des boutons

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.className.trim(); 

        console.log("Action détectée :", action);

        switch (action) {
            case 'new':
                showScreen('newGameEcran');
                break;

            case 'Join': 
                showScreen('joinGameEcran');
                break;

            case 'scoreboard':
                showScreen('scoreboardEcran');
                chargerScoreboard();
                break;

            case 'credits':
                showScreen('creditsEcran');
                break;

            case 'retour':
                showScreen('mainEcran');
                break;

            case 'lancer-partie':
                const pseudoNew = (document.querySelector('#pseudo-input') as HTMLInputElement)?.value;
                const diff = (document.querySelector('#difficulte-select') as HTMLSelectElement)?.value;
                demarrerJeu(pseudoNew || 'Goku', diff || 'normal');
                break;

            case 'rejoindre-partie':
                const pseudoJoin = (document.querySelector('#pseudo-join-input') as HTMLInputElement)?.value;
                demarrerJeu(pseudoJoin || 'Vegeta', 'normal');
                break;
        }
    });
});


function demarrerJeu(pseudo: string, diff: string) {
    Object.values(ecrans).forEach(e => e.style.display = 'none');
    canvas.style.display = 'block';

    if (!gameStarted) {
        gameStarted = true;
        startGame(canvas, pseudo, diff);
    }
}

function chargerScoreboard() {
    const tempSocket = io(window.location.hostname + ':8080');
    tempSocket.emit('request:scores');
    tempSocket.once('response:scores', (scores: any[]) => {
        const listContainer = document.querySelector('#scoreboard-list'); 
        if (listContainer) {
            listContainer.innerHTML = ''; 
            scores.forEach((s, index) => {
                const medaille = index === 0 ? ' 🥇' : `${index + 1}.`;
                listContainer.innerHTML += `<p>${medaille} ${s.pseudo} : <strong>${s.score}</strong> pts</p>`;
            });
        }
        tempSocket.disconnect();
    });
}
