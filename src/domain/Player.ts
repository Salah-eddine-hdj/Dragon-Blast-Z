import type { PlayerStat } from '../../common/PlayerStat';


export class Player{
    private stat: PlayerStat;
    private canvasHeight: number;
    private canvasWidth: number;


    public constructor(canvasHeight: number,canvasWidth: number){
        this.canvasHeight = canvasHeight;
        this.canvasWidth = canvasWidth;
        this.stat = {x: 0,y:0,speed: 5,width: 80,height: 100,vx: 0, vy: 0,lives: 3};

    }


    move():void{
        this.stat.x += this.stat.vx * this.stat.speed;
        this.stat.y += this.stat.vy * this.stat.speed;


        this.stat.x = Math.max(0,Math.min(this.stat.x,this.canvasWidth-this.stat.width));
        this.stat.y = Math.max(0,Math.min(this.stat.y,this.canvasHeight-this.stat.height)); 

    }

    takeHit(): void {
        this.stat.lives -= 1;
    }

    isDead(): boolean {
        return this.stat.lives <= 0;
    }

    


    setDirection(key: String,active: boolean):void{
        switch(key){
            case 'd':
                this.stat.vx = active ? 1 : 0;
                break;

            case 'q':
                this.stat.vx = active ? -1:0;
                break;
            case 's':
                this.stat.vy = active ? 1:0;
                break;

            case 'z':
                this.stat.vy = active ? -1:0;
                break;



        }


      
            
    }

    get position(): PlayerStat{
        return this.stat;
    }

}

