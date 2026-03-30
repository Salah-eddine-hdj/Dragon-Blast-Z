import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

export default class Scoreboard {
    static data: Database;

    static async initBDD() {
        this.data = await open({
            filename: "db.sqlite",
            driver: sqlite3.Database,
        });

        await this.data.run('CREATE TABLE IF NOT EXISTS scoreboard(pseudo TEXT PRIMARY KEY, score INT)');
        console.log(" Base de données des scores initialisée !");
    }

    static async saveScore(pseudo: string, score: number) {
        const existing = await this.data.get('SELECT score FROM scoreboard WHERE pseudo=?', pseudo);
        
        if (existing) {
            if (score > existing.score) {
                await this.data.run('UPDATE scoreboard SET score = ? WHERE pseudo = ?', score, pseudo);
            }
        } else {
            await this.data.run('INSERT INTO scoreboard VALUES (?,?)', pseudo, score);
        }
    }

    static async getTopScores(): Promise<{pseudo: string, score: number}[]> {
        return await this.data.all('SELECT pseudo, score FROM scoreboard ORDER BY score DESC LIMIT 10');
    }
}