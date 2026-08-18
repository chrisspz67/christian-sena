/*const add = (a,b)=>  a+b;
console.log(add(3,5));*/


/*1.crea una funcion llamda aviso de lluvia,que contenga un unico parametro y que este sea
 boleano que indique que esta lloviendo si esta lloviendo se imprimira por pantalla que esta lloviendo en caso
 contrario se imprimira no esta lloviendo*/
 
 /*function avisoDeLluvia(estaLloviendo) {
    if (estaLloviendo) {
      console.log("Está lloviendo");
    } else {
      console.log("No está lloviendo");
    }
  }
  
 
  let respuestaUsuario = prompt("¿Está lloviendo? (true/false)");
  
  
  let estaLloviendo = respuestaUsuario.toLowerCase() === 'true';
  

  avisoDeLluvia(estaLloviendo);*/



 /*crea una funcion llamada calcular, la funcion contendra tres parametros:primer parametro x,y,z.  
 estos 3 parametros seran numeros.la funcion tiene que retornar el resultado de sumar x con y multiplicado con z*/


/* function calcular() {
 

let x = prompt("ingrese el valor de x");
let y = prompt("ingrese el valor de y");
let z = prompt("ingrese el valor de z");

let resultado = (x + y) * z;
  console.log("El resultado de la operación es:", resultado);

}
calcular();*/


/*cree una funcion llamada calculadora que reciba 3 parametros, uno sera un string llamado operacion y 
dos seran numeros llamados X y, Y, el string nos indicara el tipo de operacion que se llevara a cabo entre X y Y .Es decir si la operacion es 
igual a suma , se debe de hacer con suma,resta,multiplicacion y division, en caso que el valor de la operacion no corresponda por inguno
de los mencionados la funcion devolera por defecto el -1
*/

/*function calculadora(operacion, X, Y) {
  switch (operacion) {
      case 'suma':
          return X + Y;
      case 'resta':
          return X - Y;
      case 'multiplicacion':
          return X * Y;
      case 'division':
          if (Y === 0) {
              console.error("Error: División por cero.");
              return -1;
          } else {
              return X / Y;
          }
      default:
          return -1;
  }
}

calculadora();*/

//ejemplo concatenar

let suma = 0;
for (let i = 1; i <= 12; i++) {
  suma += i;
}

console.log("La suma es :",suma);
