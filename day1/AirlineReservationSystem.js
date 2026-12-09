const prompt = require('prompt-sync')();

const seats = [false, false, false, false, false, false, false, false, false, false];
function ReserveAirlineSeat(){
    while(true){
    let section = prompt("\nPlease Type 1 for First Class or Type 2 for Economy Class. 0 to exit: ");

    if (section == '1'){
      for(let index = 0; index < 5; index ++){
          if (seats[index] == false){
              seats[index] = true;
              console.log("\n\t======= Boarding Pass =======\n");
              console.log(`Seat number: ${index + 1}\n`);
              console.log("Section: First Class\n");
              break;
          }else if (index + 1 == 5 && seats[index] == true ){
            let choice = prompt("\nFirst Class is full. Is Economy Class acceptable? (yes/no): ");
            if(choice.toLowerCase() === "yes"){
            for(let index = 5; index < 10; index++){
                if(index +1 == 10 && seats[index] == true ){
                    console.log("\nOops, Economy class is full too.\n Next Flight leaves in 3 hours\n");
                }else{
                    if(seats[index] == false){
                    seats[index] = true;
                    console.log("\n\t======== Boarding Pass ========\n");
                    console.log(`Seat number: ${index + 1}\n`);
                    console.log("Section: Economy Class\n");
                    break;
                }
                }
                 }
            }else{
                console.log("Next flight leaves in 3 hours...\n");
            }
        }
      }
    } else if(section == '2'){
        
        for(let index = 5; index < 10; index++){
            if(seats[index] == false){
            seats[index] = true;
            console.log("\n\t========= Boarding Pass ========\n");
            console.log(`Seat number: ${index + 1}\n`);
            console.log("Section: Economy Class\n");
            break;
            }else if (seats[index] !== false && index + 1 == 10){
                 let choice = prompt("\nEconomy Class is full. Is First Class acceptable? (yes/no): ");
                if(choice.toLowerCase() === "yes"){
                    for(let index = 0; index < 5; index++){
                        if(index +1 == 5 && seats[index] == true ){
                            console.log("\nOops, First class is full too.\n Next Flight leaves in 3 hours");
                        }else{
                            if(seats[index] == false){
                            seats[index] = true;
                            console.log("\n\t======== Boarding Pass =========\n");
                            console.log(`Seat number: ${index + 1}\n`);
                            console.log("Section: Economy Class\n");
                            break;
                            
                             }
                         }
                     }
                }else{
                    console.log("Next flight leaves in 3 hours...\n");
                }

            }
            }

    }else if (section == '0')return;
    else{
        console.log("invalid option\n")
    }
    }    
}

ReserveAirlineSeat();