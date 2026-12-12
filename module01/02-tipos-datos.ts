const baseUrl: string = "https://omnipizza-frontend.onrender.com";
console.log(`Base URL: ${baseUrl}`);

//enum = lista cerrada
enum MarketCode{
    MX = "MX",
    US = "US",
    CH = "CH",
    JP = "JP",
    SA = "SA"
}

const selectedMarket: MarketCode = MarketCode.JP;
console.log(`Mercado ${selectedMarket}`)

const pizzaPrice: number = 1200;
const quantity: number = 2;
const subtotal: number= pizzaPrice * quantity;
const isCheckoutReady: boolean = subtotal > 0;

console.log(`subtotal JP: ${subtotal}`);
console.log(`¿listo para checout? ${isCheckoutReady}`);

const marketCodes: string[] = ["MX", "US", "CH", "JP", "SA"];
console.log(`Mercado: ${marketCodes.length} - Primer elemento: ${marketCodes[0]}`)

for (let i=0; i < marketCodes.length;i++){
    console.log(`Mercado ${i + 1}: ${marketCodes[i]}`)
}

marketCodes.forEach((market)=>{
    console.log(`Mercado: ${market}`);
})

for(const market of marketCodes){
    console.log(`Mercado: ${market}`);
}

let httpResponse:[number, string, boolean] = [400, "Not Found", true];
let loginResults: [boolean, string] = [true, "Ok"]