import type { Player } from '../src/domain/Player.ts';
import type { Server } from 'socket.io';

export function emitPlayerGameOver(
	player: Player,
	socketId: string,
	startTime: number,
	io: Server
): void {
	const survivalTime = Math.floor((Date.now() - player.startTime) / 1000);
	const finalScore = player.ennemieKilled * 100 + survivalTime * 10;
	io.to(socketId).emit('game:over', {
		survivalTime,
		enemiesDefeated: player.ennemieKilled,
		score: finalScore,
	});
}

export function checkTeamGameOver(
	players: Map<string, Player>,
	startTime: number,
	isGameOver: boolean,
	io: Server
): boolean {
	if (isGameOver || players.size === 0) return false;

	const allDead = [...players.values()].every(p => p.isDead());
	if (!allDead) return false;

	const survivalTime = Math.floor((Date.now() - startTime) / 1000);
	const totalKills = [...players.values()].reduce(
		(sum, p) => sum + p.ennemieKilled,
		0
	);

	io.emit('game:over', {
		survivalTime,
		enemiesDefeated: totalKills,
		score: totalKills * 100 + survivalTime * 10,
	});

	return true;
}
