import type { GameState } from '../../server/types';

let serverState: GameState = {
	enemies: [],
	scores: {},
	players: {},
	projectiles: [],
	boss: null,
	enemyProjectiles: [],
	dragonBalls: [],
};

export function renderGameOver(
	context: CanvasRenderingContext2D,
	canvas: HTMLCanvasElement,
	finalStats: { survivalTime: number; enemiesDefeated: number; score: number },
	images: { gameOverBg: HTMLImageElement }
): void {
	if (images.gameOverBg.complete) {
		context.drawImage(images.gameOverBg, 0, 0, canvas.width, canvas.height);
	}

	context.fillStyle = 'rgba(0, 0, 0, 0.5)';
	context.fillRect(0, 0, canvas.width, canvas.height);
	context.textAlign = 'center';

	context.shadowColor = 'black';
	context.shadowBlur = 10;
	context.fillStyle = '#ff4500';
	context.font = 'bold 90px "Arial Black", sans-serif';
	context.fillText(
		'FIN DE LA PARTIE',
		canvas.width / 2,
		canvas.height / 2 - 150
	);
	context.shadowBlur = 0;

	context.fillStyle = '#f0e68c';
	context.font = 'bold 35px Arial, sans-serif';
	context.fillText(
		`Temps de survie : ${finalStats.survivalTime} secondes`,
		canvas.width / 2,
		canvas.height / 2 - 30
	);
	context.fillText(
		`Ennemis abattus : ${finalStats.enemiesDefeated}`,
		canvas.width / 2,
		canvas.height / 2 + 20
	);

	context.fillStyle = '#00FFFF';
	context.font = 'bold 50px "Arial Black", sans-serif';
	context.fillText(
		`SCORE FINAL : ${finalStats.score}`,
		canvas.width / 2,
		canvas.height / 2 + 100
	);

	const btnWidth = 250;
	const btnHeight = 60;
	const btnX = canvas.width / 2 - btnWidth / 2;
	const btnY = canvas.height / 2 + 180;

	context.fillStyle = 'orange';
	context.fillRect(btnX, btnY, btnWidth, btnHeight);
	context.lineWidth = 4;
	context.strokeStyle = 'black';
	context.strokeRect(btnX, btnY, btnWidth, btnHeight);

	context.font = 'bold 28px Arial, sans-serif';
	context.textAlign = 'center';
	context.textBaseline = 'middle';
	context.shadowColor = 'black';
	context.shadowOffsetX = 2;
	context.shadowOffsetY = 2;
	context.shadowBlur = 0;
	context.fillStyle = 'red';
	context.fillText('REJOUER', canvas.width / 2, btnY + btnHeight / 2);
	context.shadowColor = 'transparent';
	context.lineWidth = 1.5;
	context.strokeStyle = 'black';
	context.strokeText('REJOUER', canvas.width / 2, btnY + btnHeight / 2);
	context.textBaseline = 'alphabetic';
}

export function renderEnemyProjectiles(
	context: CanvasRenderingContext2D,
	projectiles: any[]
): void {
	for (const proj of projectiles) {
		const cx = proj.pos.x + proj.width / 2;
		const cy = proj.pos.y + proj.height / 2;

		// Sphère d'énergie violette
		context.fillStyle = '#cc00ff';
		context.beginPath();
		context.arc(cx, cy, proj.width / 2, 0, Math.PI * 2);
		context.fill();

		// Noyau lumineux blanc
		context.fillStyle = '#ffffff';
		context.beginPath();
		context.arc(cx, cy, proj.width / 4, 0, Math.PI * 2);
		context.fill();
	}
}
