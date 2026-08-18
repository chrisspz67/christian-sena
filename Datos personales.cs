/*
 * Creado por SharpDevelop.
 * Usuario: Estudiante 14
 * Fecha: 19/10/2022
 * Hora: 9:54 a. m.
 * 
 * Para cambiar esta plantilla use Herramientas | Opciones | Codificación | Editar Encabezados Estándar
 */
using System;

namespace Datospersonales
{
	class Program
	{
		public static void Main(string[] args)
		{
			Console.WriteLine("DATOS PERSONALES");
			
			string Nombre ="MarlonAlexander";
			string Apellido ="FuchuGonzález";
			int Edad =15;
			float Peso =148;
			float Estatura = 5.7f;
			string Grado = "5to de informtica";
			string Elmoduloencurso = "Diseño y desrrollo de aplicaciones";
			
		
			Console.WriteLine("Hola, mi nombres es: " +Nombre);
			Console.WriteLine("Mi apellido es: " +Apellido);
			Console.WriteLine("Mi edad es: " +Edad);
			Console.WriteLine("Mi peso es: " + Peso);
			Console.WriteLine("Mi estatura es: " + Estatura);
			Console.WriteLine("Estoy en el grado de: " + Grado);
			Console.WriteLine("El modulo de este curso es: " + Elmoduloencurso);
	
	
			Console.ReadKey(true);
		}
	}
}