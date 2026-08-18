//Index buttons

const Btn1 = document.getElementById('Btn_1');
const Btn2 = document.getElementById('Btn_2');
const Btn3 = document.getElementById('Btn_3');

//Onclick events

Btn1.addEventListener('click', Input_Redirect);
Btn2.addEventListener('click', Mouse_Redirect);
Btn3.addEventListener('click', Onclick_Redirect);

//Redirects

function Input_Redirect() {
    window.open("Input_Event.html", "_blank");
}

function Mouse_Redirect() {
    window.open("Mouse_Event.html", "_blank");
}

function Onclick_Redirect() {
    window.open("Onclick_Event.html", "_blank");
}