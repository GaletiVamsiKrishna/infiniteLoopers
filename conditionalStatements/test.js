// if :

    // if(condition){
    //     // code to be executed if condition is true
    // }

    // if(100 > 1000){
    //     console.log("Condition is true");
    // }


    // if  else :

    if(false){
        console.log("Condition is true");
    }else{
        console.log("Condition is false");
    }

    // if  else if  else :

    let marks = 75;

    if(marks >= 90){
        console.log("Grade A");
    }else if(marks >= 80){
        console.log("Grade B");
    }else if(marks >= 70){
        console.log("Grade C");
    }else{
        console.log("Grade D");
    }

    // switch :
    let day = 3;


    switch(day){
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        default:
            console.log("Invalid day");
    }

    let role = "admin";

    switch(role){
        case "admin":
            console.log("You have full access");
          

        case "project manager":
            console.log("You have limited access");
           

        case "developer":
            console.log("You have restricted access");
            break;
        
        default:
            console.log("Invalid role");
    }


    // Tax Calculation using if else if else :