const number1 = [13, 76, 40, 60, 12];
const number2 = [20, 50, 44, 56, 31];
let choice
do {
 choice = +prompt(
    "1. Cộng hai số\n"+
    "2. Trừ hai số\n"+
    "3. Nhân hai số\n"+
    "4. Chia hai số\n"+
    "5. Thoát\n"+
    "\n"+
    "\n"+
    "Vui lòng nhập lựa chọn của bạn:")
    switch (choice) {
        case 1:{
            let result = [];
        function Cong(a, b) {
           for(let i = 0; i < number1.length;i++){
                result.push(number1[i] + number2[i] )
           }
           return result
        }
        console.log("Kết quả cộng",Cong(number1,number2));
        
            break;
        }
        case 2:{
            let result = []
                function tru(a, b) {
                    for(let i = 0 ; i < number1.length; i++){
                        result.push(number1[i] - number2[i])
                    }
                    return result
                }
                console.log(`Kết quả trừ: `, tru(number1, number2));
                
            break;
        }

        case 3:{
            let result = []
                function nhan(a, b) {
                    for(let i = 0 ; i < number1.length; i++){
                        result.push(number1[i] * number2[i])
                    }
                    return result
                }
                console.log(`Kết quả nhân: `, nhan(number1, number2));
                
            break;
        }
        case 4:{
            let result = []
                function chia(a, b) {
                    for(let i = 0 ; i < number1.length; i++){
                        result.push(number1[i] / number2[i])
                    }
                    return result
                }
                console.log(`Kết quả chia: `, chia(number1, number2));
                
            break;
        }
        case 5:{
            alert("Thoát chương trình!!")
            break;
        }
           
        default:
            alert("Số bạn chọn không hợp lệ! Vui lòng nhập lại số từ ( 1 - 5 )")
            break;
    }
} while (choice !== 5);