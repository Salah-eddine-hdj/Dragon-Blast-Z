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
		const action = button.getAttribute('class');

		switch (action) {
			case 'new':
				showScreen('newGameEcran');
                break;

			case 'lancer-partie': 
                
                const pseudoInput = document.querySelector('#pseudo-input') as HTMLInputElement;
                const difficulteSelect = document.querySelector('#difficulte-select') as HTMLSelectElement;
                
                const pseudo = pseudoInput?.value || 'Guerrier_Inconnu';
                const difficulte = difficulteSelect?.value || 'normal';

                // On cache tous les menus et on affiche le Canvas
                canvas.style.display = 'block';
                Object.values(ecrans).forEach(ecran => {
                    if (ecran) ecran.classList.remove('active');
                });

                if (!gameStarted) {
                    gameStarted = true;
                    startGame(canvas,pseudo,difficulte); 
                }
                break;	
			case 'scoreboard':
				showScreen('scoreboardEcran');
				const tempSocket = io(window.location.hostname + ':8080');
                tempSocket.emit('request:scores');
                
                // Quand on reçoit la réponse du serveur
                tempSocket.once('response:scores', (scores: any[]) => {
                    const listContainer = document.querySelector('#scoreboard-list'); 
                    
                    if (listContainer) {
                        listContainer.innerHTML = ''; 
                        
                        scores.forEach((s, index) => {
                            // On ajoute chaque joueur 
                            const medaille = index === 0 ? ' 🥇' : index + 1 + '.';
                            listContainer.innerHTML += `<p>${medaille} ${s.pseudo} : <strong>${s.score}</strong> pts</p>`;
                        });
                        
                        if (scores.length === 0) {
                            listContainer.innerHTML = '<p>Aucun score enregistré !</p>';
                        }
                    }
                    tempSocket.disconnect(); 
                });
                break;


			case 'rejoindre-partie': 
                const pseudoJoinInput = document.querySelector('#pseudo-join-input') as HTMLInputElement;
                const pseudoJoin = pseudoJoinInput?.value || 'Guerrier_Inconnu';

                canvas.style.display = 'block';
                Object.values(ecrans).forEach(ecran => {
                    if (ecran) ecran.classList.remove('active');
                });

                if (!gameStarted) {
                    gameStarted = true;
                    startGame(canvas, pseudoJoin, 'normal'); 
                }
                break;

			case 'credits':
				showScreen('creditsEcran');
				break;

			
			case 'retour':
				showScreen('mainEcran');
				break;
		}
	});
});
