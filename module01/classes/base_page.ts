import { time } from "node:console";

export class BasePage{
    protected _baseUrl: string;
    private _timeout: number = 30000;

    constructor(baseUrl: string){
        this._baseUrl = baseUrl;
    }

    //getter y setters --- Accessors y mutators
    get baseUrl():string{
        return this._baseUrl
    }
    get timeout():number{
        return this._timeout
    }

    set timeout(timeValue: number){
        if(timeValue<0){
            console.log("Error: timeout can't be negative");
        }

        this._timeout = timeValue;
        console.log(`Timeoyt set to: ${timeValue}ms`);
    }

    navigate(path:string):void{
        console.log(`Navifating to: ${this._baseUrl}${path}`);
    }

    navigateArrow =(path:string): void => {
        console.log(`Navifating to: ${this._baseUrl}${path}`);
    }

    waitForLoad():void{
        console.log(`Waiting uo to: ${this._timeout}ms for the page to load...`);
    }
}

const basePageDemo = new BasePage("https://omnipizza-fromtend.onrender.com");
console.log(`BaseUrl (getter): ${basePageDemo.baseUrl}`);
basePageDemo.navigate("/checkout");
basePageDemo.navigateArrow("/checkout");
basePageDemo.waitForLoad();