for(var i = 1;i <= 5; i++){
    console.log(i);
}

console.log("using while loop");
i = 1;
while(i <= 5){
    console.log(i);
    i++;
}

console.log("using do while loop");
i = 1;
do{
    console.log(i);
    i++;
}while(i <= 5);

let arr = [10,20,30,40,50];

console.log("using for...in loop");
for(let index in arr){
    console.log(index);
}

console.log("using for...of loop");
for(let val of arr){
    console.log(val);
}