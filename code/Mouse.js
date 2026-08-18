const RT = document.getElementById('RT_1');

//On mouse over / On mouse out

/*
RT.addEventListener('mouseenter', MouseOn);
RT.addEventListener('mouseout', MouseOut);
function MouseOn(){
    RT.style.color = 'white';
};

function MouseOut(){
    RT.style.color = 'black';
};
*/

//On mouse down / On mouse up

/*
RT.addEventListener('mouseup', MouseUp);
RT.addEventListener('mousedown', MouseDown);

function MouseUp(){
    RT.style.color = 'white';
};

function MouseDown(){
    RT.style.color = 'black';
};
*/

//On mouse over (Image)

RT.addEventListener('mouseenter', () => {
    RT.style.fontSize = '60px';
});

RT.addEventListener('mouseleave', () => {
    RT.style.fontSize = '40px';
});