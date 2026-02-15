
window.onload = function() {
    
   
    let who = ['El perro', 'Mi abuela', 'Su tortuga', 'Mi canario'];
    let action = ['se comió', 'orinó', 'aplastó', 'rompió'];
    let what = ['mi tarea', 'las llaves', 'el coche'];
    let when = ['antes de clases', 'justo a tiempo', 'cuando terminé', 'mientras rezaba'];

    let quien = who[Math.floor(Math.random() * who.length)];
    let accion = action[Math.floor(Math.random() * action.length)];
    let que = what[Math.floor(Math.random() * what.length)];
    let cuando = when[Math.floor(Math.random() * when.length)];

   
    let excuse = quien + " " + accion + " " + que + " " + cuando;

    let parrafo = document.getElementById("excuse");
    parrafo.innerHTML = excuse;
    
}
