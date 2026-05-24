let sonic = {
    name: "Соник",
    description: "Сверхзвуковой синий ёж",
    dimension: "Sonic The Hedgehog",
    image: "sonic.jpg",
    info: "https://sonic.fandom.com/ru/wiki/%D0%81%D0%B6_%D0%A1%D0%BE%D0%BD%D0%B8%D0%BA"
}

let onizuka = {
    name: "Эйкити Онидзука",
    description: "22 года. Крутой учитель",
    dimension: "GTO",
    image: "onizuka.jpg",
    info: "https://rutube.ru/plst/560233/"
}

function char_wrapper(char) {
    let res = "";
    res += "<div class='character-card'>";
    res += ("<h2>" + char.name + "</h2>"); // Имя
    res += ("<h3>" + char.dimension + "</h3>"); // Вселенная
    res += ("<img src='images/" + char.image + "' alt='" + char.name + "'>"); // Картинка
    res += "<br>";
    res += ("<p>" + char.description + "</p>"); // Описание
    res += ("<a href='" + char.info + "' target='_blank'>Дополнительная информация</a>"); // Доп. информация
    res += "</div>";
    return res;
}

function set_character(char) {
    let wrapped_char = char_wrapper(char);
    document.getElementById("char_container").innerHTML = wrapped_char;
}