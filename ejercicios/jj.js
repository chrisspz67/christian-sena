/*hacer un programa que pida por teclado un dia de la semana segun el dia de la semana debe decirte que asignatura te 
toca ese dia una asignatura por dia con las materias basicas en js*/

// Función para determinar la asignatura según el día
function asignaturaDelDia(dia) {
    switch (dia.toLowerCase()) {
      case 'lunes':
        return 'Matemáticas';
      case 'martes':
        return 'Lengua';
      case 'miércoles':
        return 'Ciencias';
      case 'jueves':
        return 'Historia';
      case 'viernes':
        return 'Geografía';
      default:
        return 'Día no válido. Ingresa un día de la semana (lunes, martes, etc.).';
    }
  }
  
  // Pedir al usuario que ingrese el día de la semana
  let diaIngresado = prompt("Ingrese el día de la semana (lunes, martes, etc.):");
  
  // Llamar a la función y mostrar el resultado
  let asignatura = asignaturaDelDia(diaIngresado);
  console.log("Hoy tienes:", asignatura);