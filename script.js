window.onload = function () {
    let canvas = document.getElementById("canvas");

    if (canvas && canvas.getContext) {
        let ctx = canvas.getContext("2d");

        if (!ctx) {
            alert("No se soporta la etiqueta canvas");
            return;
        }

        ctx.fillStyle = "yellow";     // Fondo
        ctx.strokeStyle = "black";    // Borde
        ctx.lineWidth = 5;            // Grosor del borde

        ctx.fillRect(50, 50, 100, 100);   // Dibuja el rectángulo
        ctx.strokeRect(50, 50, 100, 100); // Dibuja el borde

        //lineas
        ctx.lineWidth=10//grosor de linea
        ctx.strokeStyle = "red";  // Color de la línea
        // Inicia el trazo
        ctx.beginPath();// Inicia el trazo
        ctx.lineCap = "round"; // Estilo de los extremos de la línea
        ctx.moveTo(200,50); // Mueve la pluma 
        ctx.lineTo(500,50); // Dibuja una línea hasta este punto
        ctx.stroke();        // Traza la línea

        ctx.lineWidth=15
        ctx.strokeStyle = "blue";
       
        ctx.beginPath();  
        ctx.moveTo(200,80);  
        ctx.lineTo(300,80); 
        ctx.stroke();

        //arcos
        ctx.beginPath();
        ctx.arc(250, 200, 50, 1.1 * Math.PI, 1.9 * Math.PI); // Dibuja un arco
        ctx.strokeStyle = "green";
        ctx.stroke(); // Traza el arco

        ctx.beginPath();
        ctx.arc(380, 200, 50, 1.1 * Math.PI, 1.9 * Math.PI,true); // Dibuja un arco
        ctx.strokeStyle = "green";
        ctx.stroke(); // Traza el arco
        
        //circulos
        ctx.beginPath();
        ctx.arc(100,250, 50, 0, 2 * Math.PI);//
        ctx.fillStyle = "purple";
        ctx.fill();//rellena el circulo
        ctx.strokeStyle = "black";//borde del circulo
        ctx.lineWidth = 3;//grosor del borde
        ctx.stroke();//dibuja el borde del circulo

        
    }
}