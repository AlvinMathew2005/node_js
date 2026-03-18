const readline=require("readline");
const r1=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
r1.question("Enter a number of week:",(num)=>{
    let day;
    switch(Number(num)){
        case 1:day="sunday";break;
        case 2:day="Monday";break;
         case 3:day="Tuseday";break;
          case 4:day="Wednesday";break;
           case 5:day="Thursday";break;
            case 6:day="Friday";break;
             case 7:day="Saterday";break;
             default:
                console.log("Inavlid input!!");
    }
    console.log("Week is",day);
    r1.close();
})