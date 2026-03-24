import sqlite3, { Database } from 'sqlite3';
import fs from "fs";

import type { PlayerStat } from './PlayerStat.ts';

export default class Scoreboard{

    data : Database;

    constructor(){
        this.data = new Database("db.sqlite");

    }

    async saveScore(){
        await this.data.run('INSERT INTO scoreboard VALUES (?,?)', 'test', 0);
    }

    async newHighscore(){
        const player = await this.data.get('SELECT pseudo FROM scoreboard WHERE pseudo=?', 'test');
        if(player===null){
            return false;
        }
        await this.data.run('UPDATE scoreboard SET score = ? WHERE pseudo = ?', 5, 'test');
    }

}