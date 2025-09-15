// ✳️ Задание 1. Объект student
var student = {
    student_name: "Ruzana",
    student_surname: "Pansharova",
    group: "IT",
    month_study: 1,
    graduate: false,
    major: "Information-Technology",
    months_completed: 5
};

//✳️ Задание 2. Объект bankAccount
var bankAccount = {
    account_number: "1234567890",
    currency: "KGS",
    balance: 15000,
    owner_name: "Ruzana Pansharova",
    isBlocked: false
};


// ✳️ Задание 3. Программа приветствия

user_name = prompt("Введите имя: ");
user_surname = prompt("Введите фамилию: ")
document.writeln(`Здравствуйте, ${user_name} ${user_surname}!`)