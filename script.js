

//1-masala
let a=+prompt("Son kiriting: ");
if(a == 0){
    console.log(a, "son 0 ga eng");
    
}else {
    if(a > 0){
        console.log(a +1);
    }else{
        console.log(a-2);
        
    }
}


//2-masala 
let b=+prompt("Son kiriting: ");
let c=+prompt("2-Sonni kiriting");
if(b === c){
    b=0;
    c=0;
    console.log(b,c);
    
}else {
   console.log(a+b);
   
}

//3-masala
let n=+prompt("son kiriting");
for(let i;i<=n; i++){
    if(i % 5 !==0 ){
        console.log(i);
        
    }
}

//4-masala
let f=+prompt("Son kiriting");
if(f > 0){
    console.log(f+1);
    
}else{
    console.log(f);
    
}

//5-masala
let a1 = 5;
let b1 = 4;

a1 = a1 + b1; 
b1 = a1 - b1; 
a1 = a1 - b1; 

console.log("a =", a1);
console.log("b =", b1);



//6-masala
let massiv = [4,1,6,8,9,12,44,36,78];
let qidir = Number(prompt("Son kirit"));
if(massiv.includes(qidir)){
    console.log("bor");
}else{
    console.log("yuq");
}



//7-masala
let massiv1 = [4,1,6,8,9,12,44,36,78];
let min = massiv1[0];
let index = 0;
for(let i; i<massiv1.length; i++){
    if(massiv1[i]< min){
        min = massiv1[i];
        index = i;
    }
}
console.log("eng kichik son:", min);
console.log("Indeksi:", index);



//8-masala
let massiv2 = [4,1,6,8,9,12,44,1,1,136,78]	;
let count =0;
for(let i = 0; i < massiv2.length;i++){
    if(massiv2[i] ===1){
        count++
    }
}
console.log("1 soni ", count, "marta takrorlandi");


//9-masala
function tekshir(son) {
    if(son % 2 === 0){
        return "Juft"
    }else{
        return "toq"
    }
}
console.log(tekshir(4));

//10-masala



let son1 =+ prompt("1 -sonni kirit");
let son2 =+ prompt("2 -sonni kirit");
let son3 =+ prompt("3 -sonni kirit");

function tek(son1,son2,son3){
   let   max = son1;
   if(b > max){
    max = b
   }if(c >max){
    max = c
   }   
   return max;
}
console.log(tek());

