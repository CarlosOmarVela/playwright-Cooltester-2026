const VALID_USER = "admin";
const VALID_PASS = "Test123!";

function login(username: string, password: string): boolean{
    if(username === VALID_USER && password === VALID_PASS){
        console.log(`Login successful for user: ${username}`)
        return true;
    }else{
        console.log(`Login successful for user: ${username}`)
        return false;
    }
}

function loginTernary(username: string, password: string): boolean{
    const isSuccess = username === VALID_USER && password === VALID_PASS;
    console.log(isSuccess ? `Ternary Login Successful: ${username}` : `Ternary Login Failed: ${username}`);
    return isSuccess;
}

function loginEarlyReturn(username: string, password: string): boolean{
    if(username !== VALID_USER && password !== VALID_PASS){
        console.log(`Login Early failed for user ${username}`);
        return false;
    }
    console.log(`Login Early successful for user: ${username}`);
    return true;
}

function loginGuardClause(username: string, password: string): boolean{
    if(username !== VALID_USER){
        console.log("Invalid username");
        return false;
    }
    if(password !== VALID_PASS){
        console.log("Invalid password");
        return false;
    }

    console.log(`Login Guard clause successful for user: ${username}`);
    return true;
}

const loginDemo = login("admin","Test123!");
const loginTernaryDemo = loginTernary("guest","wrong");
const loginDemoEarly = loginEarlyReturn("admin", "Test123!");
const loginDemoGuard = loginGuardClause("gest", "Test123!")

console.log(`Resultado from login: ${loginDemo}`);
console.log(`Resultado from login Ternary: ${loginTernaryDemo}`);
console.log(`Resultado from login Early: ${loginDemoEarly}`);
console.log(`Resultado from loginGuard Clause: ${loginDemoGuard}`);
