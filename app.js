const plusOne = document.querySelector(".plus-one");
const plusTwo = document.querySelector(".plus-two");
const plusTree = document.querySelector(".plus-three");
const plusFour = document.querySelector(".plus-four");
const whatIsThat = document.querySelector("#cyber");
const hackerClass = document.querySelector("#hackers");
const whatTheyDo = document.querySelector("#do");
const hackerLvl = document.querySelector("#lvl");

const paragraph = creatText();

plusOne.onclick = function() {
    whatIsThat.appendChild(paragraph);
    paragraph.innerHTML = "Кибербезопасность — это комплекс мер по защите компьютеров, сетей, программ и данных от цифровых атак, кражи, повреждения или несанкционированного доступа, обеспечивающий их целостность, конфиденциальность и доступность для законных пользователей.";
    plusOne.innerHTML = "-";
    plusTwo.innerHTML = "+";
    plusTree.innerHTML = "+";
    plusFour.innerHTML = "+";
}

plusTwo.onclick = function() {
    hackerClass.appendChild(paragraph);
    paragraph.innerHTML = "«Белые» хакеры используют свои навыки только для общего блага, а не в злонамеренных целях. Их также называют этичными хакерами. <br>   <br> «Черные» хакеры — это злоумышленники, о которых думает большинство людей, когда речь заходит о хакерах. Этих хакеров также называют киберпреступниками или злоумышленниками. <br>   <br> «Серые» хакеры находятся между «белыми» и «черными», то есть они могут иногда использовать свои хакерские навыки во благо, а могут и со злым умыслом.";
    plusOne.innerHTML = "+";
    plusTwo.innerHTML = "-";
    plusTree.innerHTML = "+";
    plusFour.innerHTML = "+";
}

plusTree.onclick = function() {
    whatTheyDo.appendChild(paragraph);
    paragraph.innerHTML = "«Белые» хакеры работают с организациями, помогая им выявлять и устранять уязвимости в системах безопасности. <br>   <br> «Черные» хакеры используют уязвимости в системах, сетях и учетных записях, чтобы похитить данные, установить вредоносное программное обеспечение или нарушить работу людей и организаций. «Черные» хакеры мотивированы финансовой выгодой. <br>   <br> «Серые» хакеры мотивированы желанием повысить безопасность, а также желанием раскрыть уязвимости в ней.";
    plusOne.innerHTML = "+";
    plusTwo.innerHTML = "+";
    plusTree.innerHTML = "-";
    plusFour.innerHTML = "+";
}

plusFour.onclick = function() {
    hackerLvl.appendChild(paragraph);
    paragraph.innerHTML = "Script-kiddie (Скрипт-кидди): Новичок, который использует чужие программы и скрипты, не понимая принципов работы систем, лишь для мелких проделок. <br>   <br> Cracker (Крэкер): Специалист среднего уровня, который умеет применять готовые инструменты для взлома защиты ПО, но не создает их сам и не ищет уязвимости. <br>   <br> Hacker (Хакер): Эксперт, глубоко понимающий ПО и «железо», способный самостоятельно находить уязвимости и разрабатывать свои инструменты для атак или защиты.";
    plusOne.innerHTML = "+";
    plusTwo.innerHTML = "+";
    plusTree.innerHTML = "+";
    plusFour.innerHTML = "-";
}

function creatText() {
    const creatParagraf = document.createElement("p");
    return creatParagraf;
}


