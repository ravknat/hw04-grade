//nishnebi if elseis gamoyenebit
let score = 90
let grade = ''
let result = ''

if(score >= 91){
    grade = "A"
}else if(score >= 81){
    grade = "B"
}else if(score >= 71){
    grade = "C"
}else if(score >= 61){
    grade = "D"
}else if(score >= 51){
    grade = "E"
}else{
    grade = "F"
}
console.log(grade)

result = score >= 51 ? "passed" : "not passed"
console.log(result)

const gradeLetter = "B"
switch(gradeLetter){
    case "A":
    console.log("ფრიადი")
    break

    case "B":
        console.log("ძალიან კარგი")
        break

        case "C":
            console.log("კარგი")
            break

            case "D":
                console.log("დამაკმაყოფილებელი")
                break

                case "E":
                console.log("დაბალი")
                break

                default:
                    console.log("ჩაჭრილი")
                    break        
  }

