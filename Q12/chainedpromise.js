function task1(){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Tasl 1 completed...");
            resolve(10);
        },1000);
    });
}
function task2(value){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Tasl 2 completed...");
            resolve(value*2);
        },1000);
    });
}
function task3(value){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Tasl 3 completed...");
            resolve(value+5);
        },1000);
    });
}

task1()
.then(task2)
.then(task3)
.then(result => {
    console.log("Final Result:", result);
})