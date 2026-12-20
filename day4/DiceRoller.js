let diceRollSums = [];

function rollDice(){
   const firstDice = Math.floor((Math.random() * 6) + 1);
   const secondDice = Math.floor((Math.random() * 6) + 1);
   const Sum = firstDice + secondDice;
  // console.log("sum: ", Sum);
   //console.log(`First Dice rolled: ${firstDice}\nSecond Dice rolled: ${secondDice}\n Sum = ${Sum}`);
   if(!diceRollSums[Sum]){
    diceRollSums[Sum] = 1;
   }else{
    diceRollSums[Sum] += 1;
   }
    //console.log(diceRollSums);
}

for(let index =1; index <= 36_000_000; index++){
    rollDice();
}

console.log("Dice Rolled \t Tally \n ");
for(let index = 2; index < 13; index++){
    console.log(`${index} \t \t ${diceRollSums[index] > 0 ? diceRollSums[index] : 0}\n`);
} 
