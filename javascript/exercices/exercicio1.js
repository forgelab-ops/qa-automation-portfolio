let isSuccessfulResponse = (statusCode) => {
    if(statusCode >= 200 && statusCode <=299) {
        return true;
    }
    else {return false;}
}
console.log("200 =" + isSuccessfulResponse(200));
console.log("201 =" +isSuccessfulResponse(201));
console.log("204 =" +isSuccessfulResponse(204));
console.log("299 =" +isSuccessfulResponse(299));
console.log("400 =" +isSuccessfulResponse(400));
console.log("500 =" +isSuccessfulResponse(500));