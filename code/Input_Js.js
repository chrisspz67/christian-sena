//Input events

const Input = document.getElementById('Input_1');
const On_Select = document.getElementById("OS_1");

//On blur
Input.addEventListener('blur', OnBlur);
function OnBlur() {
    Input.value = Input.value.toUpperCase(); 
}

//On change
Input.addEventListener('change', Change);
function Change() {
    Input.value = Input.value.toUpperCase()
}

//On submit

Input.addEventListener('select', OnSelect)
function OnSelect() {
    On_Select.textContent = "Acabas de seleccionar un input"
}