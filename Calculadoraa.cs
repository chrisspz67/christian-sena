/*
 * Creado por SharpDevelop.
 * Usuario: Estudiante 14
 * Fecha: 15/11/2022
 * Hora: 9:17 p. m.
 * 
 * Para cambiar esta plantilla use Herramientas | Opciones | Codificación | Editar Encabezados Estándar
 */
using System;

namespace Calculadora
{
	class Program
	{
		public static void Main(string[] args)
		{ //PARA COMENZAR, SE INSERTA EL TIPO DE DATO, EN ESTE CASO INT Y LOS VALORES (VAR):
			
			int var1;
			int var2;
			
     		//PARA IMPRIMIR CONSOLE.WRITE Y ENTRE PARENTESIS LO QUE DESEAS ESCRIBIR CIERRAS Y PONES PUNTO Y COMA
			//LUEGO ABAJO PONES EL VALOR ES IGUAL A CONVERT PUNTO TOINT32 O 64 DEPENDENDIENDO DE LA CANTIDAD
			//Y PARA TERMINAR IMPRIMES CON CONSOLE.READLINE.
			 
			Console.Write("Ingresa el primer valor compai': ");
			var1 = Convert.ToInt32(Console.ReadLine());
			
			Console.Write("Ingresa el segundo valor, muevelo:");
			var2 = Convert.ToInt32(Console.ReadLine());
			
			//AQUI INGRESAS EL TIPO DE DATO EN ESTE CASO INT PONESEL NOMBRE DE LA OPERACIONES QUE DESEAS REALIZAR
			//LUEGO ES = A EL VALOR1 EL SIGNO DE LA OPERACION QUE DESEAS REALIZAR Y EL VALOR 2 Y CIERRAS CON PUNTO Y COMA
			
			int suma = var1 + var2;
			int resta = var1 - var2;
			long multiplicacion = var1 * var2;
			float divicion = var1 / var2;
			float modulo = var1 % var2;
			
			//POR ULTIMO PARA IMPRIMIR TODO ESTO PONES CONSOLE.WRITE ABRES PARENTESIS PONES EL RESULTADO DE LA OPERACION QUE ESTES REALIZANDO
			//EJEMPLO, EL RESULTADO DE LA SUMA ES PUNTO DOBLE SEGUIDO DE COMILLA DOBLE ESPACIO UN SIGNO DE MAS OTRA VEZ EL NOMBRE DE LA OPERACION EJEMPLO SUMA Y CIERRAS CON PUNTO Y COMA
			
			Console.Write("El resultado de la suma es:" + suma);
			Console.Write("El resultado de la resta es:" + resta);
			Console.WriteLine("El resultado de la multiplicacion es:" + multiplicacion);
			Console.WriteLine("El resultado de la divicion es:" + divicion);
			Console.WriteLine("El resultado de el modulo es:" + modulo);
			
			//FINALIZA CON SONSOLE.READKEY(TRUE O FALSE);

			Console.ReadKey(true);
		}
	}
}