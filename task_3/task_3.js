var color = prompt("СВЕТОФОР. Выберите цвет: красный, жёлтый или зелёный").toLowerCase();

if (color === "красный") {
    console.log("Стой!");
} else if (color === "жёлтый") {
    console.log("Жди!");
} else if (color === "зелёный") {
    console.log("Иди!");
} else {
    console.log("Неизвестный цвет");
}
