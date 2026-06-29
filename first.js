// const a=prompt("enter a number");
// if(a%5===0){
//     console.log("is multiple")
// }else{
//     console.log("not multiple");
// }

// const b=80;
// if(b<100 && b>=80){
//     console.log("A");
// }else if(a<80 && a>=70){
//     console.log("B");
// }else if(a<70 && a>=60){
//     console.log("C");
// }else if(a<60 && a>=50){
//     console.log("D");
// }else if(a<50 && a>=40){
//     console.log("E");
// }else{
//     console.log("fail");
// }

// let sum=0;
// for(let i=1;i<=5;i++){
//     sum+=i;
// }
// console.log(sum);

let j=1;
while(j<=10){
    console.log("revu");
    j++;
}
// let marks=[23,45,67,90];
// console.log(marks);
// console.log(marks[0]);
// marks[0]=56;
// console.log(marks[0]);

// for(let i=0;i<marks.length;i++){
//     console.log(marks[i]);
// }
let marks=[85,97,44,37,76,60];
let sum=0;
for(let i of marks){
    sum+=i;
}
let avg=sum/marks.length;
console.log(avg);

let offer=[250,645,300,900,50];
for(let i=0;i<offer.length;i++){
    offer[i]=offer[i]-0.1*offer[i];
}
console.log(offer);

let companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netfix"];
companies.shift();
companies.splice(2,1,"Ola");
companies.push("Amazon");
console.log(companies);

function myfun(){
    console.log("Hi I am Revati");
    console.log("I will definetaly get a internship");
    console.log("namah parvati patahe har har mahadev");
}
myfun();

function myfunc2( msg){
  console.log(msg);
}
myfunc2("i love my family");

//adding the number
function myfun3(a,b){
    let s=a+b;
    return s;
}
let val=myfun3(6,1);
console.log(val);

const arrsum=(x,y)=>{console.log(x+y)};
arrsum(1,2);

function vowel(str){
    let num=0;
    for(let j of str){
        if(j==='a' || j==='e'|| j=='i'|| j==='o'|| j==='u'){
            num++;
        }
    }
    return num;
}
let numvowel=vowel("revati");
console.log("Number of vowel in revati" , numvowel);//3

const vowel2=(str)=>{
    let num=0;
    for(let j of str){
       
    if(j==='a' || j==='e'|| j=='i'|| j==='o'|| j==='u'){
            num++;
        }
    }
    return num;
}
let numv=vowel2("hi");//1
console.log(numv);

let arr=[1,2,3,4];

arr.forEach((num)=>{
    console.log(num*num);
});
