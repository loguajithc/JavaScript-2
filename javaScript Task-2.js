 function greetUser(name) {
        console.log("Hi")
 }
    var userName =prompt("Name:")
    greetUser(userName)



 function EvenOdd(num) {
        if (num %2===0) {
            console.log(num+ ":Even");
        } else {
            console.log(num+":Odd");
        }
    }
    var number=prompt("number:");
    EvenOdd(Number(number));




        var marks=prompt("Enter your marks:");
    marks =Number(marks);
    if (marks>=80){
        console.log("Grade: A");
    } else if(marks>= 60){
        console.log("Grade:B");
    } else if(marks >=40){
        console.log("Grade:C");
    } else{
        console.log("Grade:Fail");
    }




    


