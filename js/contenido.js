'use strict';
// El índice de la alternativa correcta comienza en cero. Cambia el id si sustituyes toda una actividad.
const actividades = [
  {id:'mat-proporciones', area:'Matemática', icono:'regla', tono:'#214d86', pastel:'#e4edf9', titulo:'Organiza el encuentro', resumen:'Calcula proporciones y organiza los materiales de un encuentro deportivo.',
   lectura:'En un encuentro deportivo ficticio de secundaria se forman 6 equipos de 5 jugadores. Hay 18 chalecos para distribuir por igual entre los 6 equipos. Durante la segunda jornada participan 2 equipos más, con la misma cantidad de jugadores por equipo.',
   preguntas:[
    {texto:'¿Cuántos jugadores participan en la primera jornada?',opciones:['11 jugadores','18 jugadores','30 jugadores','36 jugadores'],correcta:2,explicacion:'Son 6 equipos de 5 jugadores. Al multiplicar 6 × 5 se obtienen 30.'},
    {texto:'Si se reparten todos los chalecos por igual en la primera jornada, ¿cuántos recibe cada equipo?',opciones:['3 chalecos','5 chalecos','6 chalecos','12 chalecos'],correcta:0,explicacion:'Se dividen los 18 chalecos entre los 6 equipos: corresponden 3 a cada uno.'},
    {texto:'¿Cuántos jugadores participan en total en la segunda jornada?',opciones:['32 jugadores','35 jugadores','38 jugadores','40 jugadores'],correcta:3,explicacion:'Los 8 equipos mantienen 5 jugadores cada uno. Por eso participan 8 × 5 = 40.'}]},
  {id:'com-cronica',area:'Comunicación',icono:'texto',tono:'#89501b',pastel:'#fff0cf',titulo:'Lee una crónica escolar',resumen:'Identifica la idea principal y distingue los hechos de las opiniones.',
   lectura:'Texto de práctica. El viernes, el aula de segundo organizó una lectura compartida. Primero, cada grupo eligió un relato. Luego, los estudiantes leyeron fragmentos en voz alta y explicaron sus elecciones. «La mejor parte fue escuchar otras voces», comentó una participante. Al final, la clase reunió los textos en una carpeta para volver a leerlos.',
   preguntas:[
    {texto:'¿Qué idea resume mejor el texto?',opciones:['Se suspendió una clase por falta de libros.','Un aula organizó una lectura compartida y conservó sus textos.','Un grupo escribió un reglamento deportivo.','Los estudiantes participaron en un concurso regional.'],correcta:1,explicacion:'La crónica narra la organización, el desarrollo y el cierre de una lectura compartida.'},
    {texto:'¿Qué expresión comunica una opinión?',opciones:['El aula organizó una lectura.','Cada grupo eligió un relato.','La mejor parte fue escuchar otras voces.','La clase reunió los textos.'],correcta:2,explicacion:'La expresión «la mejor parte» comunica una valoración personal de la participante.'},
    {texto:'¿Para qué se reunieron los textos en una carpeta?',opciones:['Para enviarlos a un concurso.','Para calificarlos esa tarde.','Para sustituir la lectura oral.','Para poder leerlos otra vez.'],correcta:3,explicacion:'La última oración indica explícitamente la finalidad de la carpeta.'}]},
  {id:'cyt-germinacion',area:'Ciencia y Tecnología',icono:'hoja',tono:'#28634e',pastel:'#e0eee7',titulo:'Investiga la germinación',resumen:'Compara dos grupos de semillas y aprende a interpretar la evidencia.',
   lectura:'En una experiencia ficticia se colocan 10 semillas del mismo lote en cada uno de dos recipientes. Ambos reciben la misma luz, temperatura y sustrato. El grupo A recibe agua cada día y el grupo B permanece seco. A los siete días germinaron 8 semillas de A y 1 de B.',
   preguntas:[
    {texto:'¿Qué condición se cambió de forma intencional?',opciones:['La temperatura.','El número de semillas.','El tiempo de observación.','La disponibilidad de agua.'],correcta:3,explicacion:'La diferencia planificada entre los recipientes fue el suministro de agua.'},
    {texto:'¿Qué porcentaje de las semillas del grupo A germinó?',opciones:['8 %','18 %','80 %','90 %'],correcta:2,explicacion:'8 de 10 equivale a 8/10 × 100 = 80 %.'},
    {texto:'¿Cuál es la conclusión mejor respaldada?',opciones:['En esta experiencia germinaron más semillas en el recipiente con agua.','Todas las semillas germinan siempre en siete días.','La luz impidió toda germinación.','Una sola experiencia describe a todas las especies.'],correcta:0,explicacion:'La comparación de 8 frente a 1 respalda una conclusión limitada a las condiciones observadas.'}]}
];
const fotos = [
 {id:'deporte',categoria:'Deporte',titulo:'Deporte en equipo',alt:'Equipo escolar de futsal con sus medallas en una cancha de Nuñoa.',pie:'Los integrantes del equipo levantan las manos y muestran sus medallas.'},
 {id:'comunidad',categoria:'Comunidad',titulo:'Participación en Nuñoa',alt:'Estudiantes recorren las calles del distrito con globos y carteles.',pie:'Una actividad de participación estudiantil en las calles de Nuñoa.'},
 {id:'aula',categoria:'Aula',titulo:'Encuentros de aprendizaje',alt:'Composición institucional con estudiantes en el aula y una reunión de la comunidad educativa.',pie:'La portada institucional reúne escenas de aula y de encuentro con las familias.'}
];
