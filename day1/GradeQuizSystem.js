const prompt = require('prompt-sync')();

const gradeDB = [];

function collectGradeDetails (){
    let numberOfStudents = Number(prompt("Enter number of students: "));
    let numberOfQuiz = Number(prompt("Enter number of Quizes taken: "));

    for (let index = 1; index <= numberOfStudents; index++) {
        console.log(`\n---- Student ${index}: -----\n`)
        const details = {
        student: 0,
        quizes:[]
        }
        details.student=index;
        for( let quizIndex = 1; quizIndex <= numberOfQuiz; quizIndex++ ){
            let score = Number(prompt(`Score for Quiz ${quizIndex}: `));
            details.quizes.push(score);
        }
        gradeDB.push(details);

    }

}


function getGradeReport (){
    collectGradeDetails();
    let scoreCounter = 0;
    let quizScore = 0;
    
    console.log("\t======== QUIZ GRADE REPORT ========\n");

            let quizOutput = ``;
            for(let index = 1; index <= gradeDB[0].quizes.length; index++){
                quizOutput+=`QZ${index} \t`;
            }
        
            console.log(`STUDENT \t ${quizOutput} AVG`)
            console.log("-----------------------------------------------------------");
            quizOutput = ``;
            for(let index = 0; index<gradeDB.length; index++ ){
                gradeDB[index].quizes.forEach((score)=>{
                    quizOutput+=`${score} \t`
                    quizScore +=score
                    scoreCounter++;
                })
                const studentAvg = quizScore/scoreCounter;

                console.log(`STUDENT ${gradeDB[index].student} \t ${quizOutput} ${studentAvg}\n`)
                quizOutput = ``;
            }

            console.log("-----------------------------------------------------------");
    
}

function getQuizAverages() {
    let quizIndex =0;
    let quizNumber = quizIndex + 1;
    let quizAveragesOutput = ``;
    let BestquizAverages = 0;
    let BestQuizNumber =0;
    let sum=0;
    while(quizIndex < gradeDB[0].quizes.length){
        sum=0;
    for(let index = 0; index < gradeDB.length; index++){
        sum +=gradeDB[index].quizes[quizIndex];
        //console.log(gradeDB[index].quizes[quizIndex]);
    }
    if(sum/gradeDB.length > BestquizAverages){
        BestquizAverages = sum / gradeDB.length;
        BestQuizNumber = quizNumber;
    }
    quizAveragesOutput+=`QZ${quizNumber}: ${sum/gradeDB.length}    `;
    quizIndex++;
    quizNumber++;
}
 console.log(`Quiz averages: ${quizAveragesOutput}`);
 console.log(`Best quiz: Quiz ${BestQuizNumber} (avg ${BestquizAverages})`);
}


getGradeReport()
getQuizAverages()