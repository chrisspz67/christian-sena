/*
 * Creado por SharpDevelop.
 * Usuario: Estudiante 14
 * Fecha: 25/10/2022
 * Hora: 12:19 p. m.
 * 
 * Para cambiar esta plantilla use Herramientas | Opciones | Codificación | Editar Encabezados Estándar
 */
using System;

namespace Metododeentradaysalidadedatos__
{
	class Program
	{
		public static void Main(string[] args)
		{
			Console.WriteLine("METODO DE ENTRADA Y SALIDA DE DATOS");
			
			string Nombre;
			byte edad;
			
	        //Solicitando datos de entrada
			Console.Write("Ingresa tu nombre: ");
			
			//Ingresando o leyendo datos por teclados
			Nombre = Console.ReadLine();
			Console.WriteLine("Hola tu nombre es: " + Nombre);
			
			Console.Write("Igresa tu edad: ");
			edad= byte.Parse(Console.ReadLine());
			Console.WriteLine("Tu edad es: " + edad);
				
		   
			Console.ReadKey(true);
		}
	}
}