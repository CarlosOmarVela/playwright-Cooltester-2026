
//Arrow function or anonimous

export const isSuccessCode = (code: number):boolean => code >= 200 && code < 300;

console.log(`200 is success: ${isSuccessCode(200)}`);

const getStatusMessage = (code:number) => {
    if(code >= 200 && code < 200){
        return "Success";
    }
    if (code >= 400 && code <500){
        return "Client Error";
    }
    if(code >= 500){
        return "Server error"
    }
}

console.log(getStatusMessage(404));
console.log(getStatusMessage(500));