const buttons = document.querySelectorAll('button') as NodeListOf<HTMLElement>;
const menuButton = document.querySelector('#menu-container')! as HTMLElement;
const creditsIMG = document.querySelector('#img-credits img')! as HTMLElement;
const creditsContributor = document.querySelector('#credits')! as HTMLElement;
const scoreBoard = document.querySelector('#scoreboard')! as HTMLElement;

const canvas = document.querySelector('.gameCanvas')! as HTMLCanvasElement;
	const context = canvas.getContext('2d')!;

const player = new Image()!;
player.src = 'images/testGOKU.png';

const background = new Image();
background.src = 'images/kameHouse.png'

let x = 0;
let y = 0 ;
let xDirection  = 0 ;
let yDirection = 0;


let gameReady = false;

background.onload = () => gameReady = true;

player.onload = () => gameReady = true;


function resize(){
	const saveX = x; // on sauvegarde les valeurs de notre image hauteur et
	const saveY = y;
	canvas.height = window.innerHeight;
	canvas.width = window.innerWidth;
	y = saveY;
	x = saveX;
}

function drawPlayer(){
    if (!gameReady) {
        requestAnimationFrame(drawPlayer);
        return;
    }
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(background, 0, 0); 
    context.drawImage(player, x, y);
    requestAnimationFrame(drawPlayer);	

}


function move() { //fonction du tp
	x += xDirection;
	y += yDirection;
	if (x + player.width > canvas.width || x < 0) {
		xDirection = -xDirection;
	}
	if (y + player.height > canvas.height || y < 0) {
		yDirection = -yDirection;
	}
}

buttons.forEach(button => {
	button.addEventListener('click', (_e: Event) => {
		menuButton.style.display = 'none';

		//La logique de quand on appuiera sur le bouton credits
		//VOir par la suite si preferable d'utiliser switch(pour code plus propre)

		if (button.textContent === 'CREDITS') {
			creditsIMG.style.display = 'block';
			creditsContributor.style.display = 'block';
			//La logique de quand on appuiera sur le bouton Best SCORE
		} else if (button.textContent === 'BEST SCORE') {
			scoreBoard.style.display = 'block';

		} else if(button.textContent === 'NEW GAME'){
			canvas.style.display = 'block';
			drawPlayer();
			setInterval(move, 1000 / 60);
			resize();
		}
	});
});



document.addEventListener('keydown', (_e: KeyboardEvent) => {
	yDirection *5;
});

document.addEventListener('keyup', (_e: KeyboardEvent) => {
	yDirection *5;
});


