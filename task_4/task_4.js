var number = Number(prompt("Напиши число от 1 до 9: "));
var result = "";

switch(number) {
    case 1:
        result = "I";
        break;
    case 2:
        result = "II";
        break;
    case 3:
        result = "III";
        break;
    case 4:
        result = "IV";
        break;
    case 5:
        result = "V";
        break;
    case 6:
        result = "VI";
        break;
    case 7:
        result = "VII";
        break;
    case 8:
        result = "VIII";
        break;
    case 9:
        result = "IX";
        break;
    default:
        result = "Число вне диапазона 1–9!";
}

console.log(result);
