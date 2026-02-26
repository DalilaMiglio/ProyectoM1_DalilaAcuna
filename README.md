GENERADOR DE PALETAS DE COLORES 
# Intrucciones de uso de la App 
    Ingresar a la direccion web: https://dalilamiglio.github.io/ProyectoM1_DalilaAcuna/ 
    •   Primero, escoge cuántos colores quieres en tu paleta: puedes optar por 6, 8 o 9.
	•	Después, selecciona el tipo de código de color que prefieras usar, ya sea HEX o HSL.
	•	Haz clic en Generar paleta para crear una nueva combinación de colores.
	•	Al hacer click en Generar paleta, por ejemplo opcion 6, te dara 6 colores, si eliges el 8, te dara 8 colores.
	•	Si quieres copiar un color, simplemente presiona sobre él y su código HEX se copiará automáticamente.
## Funcionalidades
- Selección de cantidad de colores (6, 8 o 9)
- Generación de colores aleatorios
- Visualización del código del color
- Copiado al portapapeles con microfeedback
## Tecnologías usadas
- HTML5 (semántico)
- CSS3
- JavaScript Vanilla
## Manual de Usuario
La aplicación permite:
	•	Generar colores aleatorios.
	•	Seleccionar cuántos colores se mostrarán en pantalla.
	•	Elegir el formato del color (HEX o HSL).
	•	Visualizar el código del color dentro de cada contenedor.
# Elegir formato de color
	En el selector Formato de color, elegir:
	•	HEX
	•	HSL
	•	Los códigos de los colores cambiarán automáticamente al formato seleccionado.

# Decisiones Técnicas – Manual Técnico
Estructura del proyecto
Decidi utilizar:
	•	Una sola página HTML para mantener la aplicación simple y estructurada.
	•	El CSS dividido en diferentes archivos para mejorar la organización.
	•	JavaScript separado para manejar la lógica de generación de colores.
# Decisiones de desarrollo
a- HTML
	•	Se utilizó maquetado semántico.
	•	Se estructuró la página con:
	•	Header (título de la Pagina)
	•	Sección de controles (botón y selectores)
	•	Sección contenedora de colores
#CSS
Se dividió en archivos separados para:
	•	Estilos generales.
	•	Estilos de contenedores de colores.
	•	Estilos de botones y formularios.
Esto permite:
	•	Mejor mantenimiento.
	•	Código más limpio.
	•	Mayor escalabilidad.
# JavaScript
decidi:
	•	Generar colores de manera aleatoria.
	•	Crear dinámicamente los contenedores según la cantidad elegida.
	•	Permitir cambiar entre formatos HEX y HSL.
	•	Manipular el DOM para actualizar los colores sin recargar la página.
# Lógica de generación
	•	Para HEX: generación de valores aleatorios entre 0 y F para construir el codigo hexadecimal. 
	•	Para HSL: generación aleatoria de:
	•	Hue (0-360)
	•	Saturation (0-100%)
	•	Lightness (0-100%)
# Pasos para descargar y ejecutar la aplicación en local
Opción 1 – Descargar ZIP
	1.	Descargar el proyecto.
	2.	Descomprimir la carpeta.
	3.	Abrir la carpeta en Visual Studio Code.
Ejecutar el archivo index.html con:
	•	Live Server, o
	•	Doble clic sobre el archivo.
## Cómo ejecutar en local
1. Clonar el repositorio
2. Abrir index.html en el navegador
# Pasos para desplegar en GitHub Pages
	1.	Subir el proyecto a un repositorio en GitHub.
	2.	Ir a la pestaña Settings del repositorio.
	3.	En el menú izquierdo, hacer clic en Pages.
	4.	En la sección Branch, seleccionar:
	•	Rama: main
	•	Carpeta: /root
	5.	Hacer clic en Save.
	6.	Esperar unos minutos.
	7.	GitHub generará automáticamente una URL pública para acceder al proyecto.
