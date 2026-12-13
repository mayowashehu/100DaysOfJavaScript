const prompt = require('prompt-sync')();

const transactions = [];
let balance = 0;
const TYPE = {"WITHDRAW": "withdraw", "DEPOSIT": "deposit"}

function createTransactionLog (type, amount, balance) {
    if (type != TYPE.DEPOSIT && type != TYPE.WITHDRAW){
        console.log("\nInvalid transaction type.");
        console.log("\n",type)
        return false;
    }
    const detail = {
        type,
        amount, 
        balance
    }
    transactions.push(detail);
    console.log("\n", transactions);
    console.log("\n", type + " of " + amount + " made succesfully.");
    return true;
}

function deposit(amount){
    if (isNaN(amount)){
        console.log("\nInvalid amount. Enter integer.");
        return false;
    }else if(amount <= 0){
        console.log("\nAmount can not be less than or equal to 0");
        return false;
    }else{
        balance+=amount;
        createTransactionLog(TYPE.DEPOSIT, amount, balance);
        return true;
    }
}

function withdraw(amount){
    if (isNaN(amount)){
        console.log("\nOnly number is accepeted for amount");
        return false;
    }else if (amount <= 0){
        console.log("\nAmount can not be less than or equal to 0")
        return false;
    }else if(amount > balance){
        console.log("\nInsufficient Balance");
        return false;
    }else{
        balance-= amount;
        createTransactionLog(TYPE.WITHDRAW, amount, balance);
        return true;
    }
}

function getTransactions(){
    if (transactions.length == 0){
        console.log("\nYou have no transactions yet.");
        return false;
    }

    console.log("\t ===== TRANSACTIONS ========")
    console.log("\tTYPE\t\tAMOUNT\t\tBALANCE\n");
    console.log("=====================================================================")
    for(let transaction of transactions){
        let CurrentType = transaction.type;
        let currentAmount = transaction.amount;
        let currentBalance = transaction.balance;
        console.log("\n\t" + CurrentType + "\t\t "+currentAmount + "\t\t" +  currentBalance);
    }

}

function getTransactionBasedOnFilter(filter, amount, type){
    if (filter !== "type" && filter !== "amount"){
        console.log("\nInvalid filter");
        return false;
    }else if(transactions.length == 0){
        console.log("\nYou have no transactions");
        return false;
    }

        if (filter === "amount"){
            //for(let transaction of transactions){
                const transactionByAmount = transactions.filter((trans) => trans.amount >= amount)
                console.log("\n", transactionByAmount);
                return true;
            //}
        } else if(filter === "type"){
            //for(let transaction of transactions){
               //if (transaction.type == type){
               console.log("type: ", type)
                 const transactionByType = transactions.filter((trans) => trans.type == type)
                console.log("\n",transactionByType);
                return true;
              // }
          //}
        }
    
}

function getBalance (){
    console.log(balance);
    return balance;
}


// main
while(true){
    console.log("\n\t======> SLICK ATM SYSTEM <========\t");
    console.log("\n\tChoose an option below to proceed \n")
    console.log("\n\t1. Deposit \t 2. Withdraw\t 3. Get All Transactions \t 4. Filter Transactions \t 5. Check Balance\t 0. Exit \n");
    let choice = Number(prompt("Choose: "));
    if (isNaN(choice)){
        console.log("\nInvalid")
    }
let currentAmount;
    switch (choice) {
        case 1:
            currentAmount = Number(prompt("Enter amount to deposit: "));
            deposit(currentAmount);
            break;
        case 2:
            currentAmount = Number(prompt("Enter amount to withdraw: "));
            withdraw(currentAmount)
            break;
        case 3:
            getTransactions();
            break;
        case 4:
            console.log("\n 1. Filter by transaction type\t 2. Filter by amount");
            let filter = prompt("Enter filter to be used: ")
            if(filter == "1"){
                filter = "type";
                let transType = prompt("Enter transaction type: ")
                getTransactionBasedOnFilter(filter,  0,  transType)
            }else if(filter == "2"){
                filter = "amount";
                currentAmount = Number(prompt("Enter amount threshold: "))
                getTransactionBasedOnFilter(filter, currentAmount, "");
            }else{
                console.log("invalid filter");
            }
            break;
        case 5:
            getBalance();
            break;
        case 0:
            return;
        default:
            break;
    }
}