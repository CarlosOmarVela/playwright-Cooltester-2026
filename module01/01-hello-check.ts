console.log("Hello QA world");

const environment: string = "QA";

console.log("Hello automation " + environment);

//string interpolation
console.log(`Hello Automation ${environment}`);

let testRun: number = 0;
console.log(`Test ejecutados: ${testRun}`);
testRun = testRun + 3;

console.log(`Test ejecutados: ${testRun}`);

console.log(`Node ${process.version}`);