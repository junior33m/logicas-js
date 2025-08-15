// temperatura

let temperatura= 30;

if (temperatura < 0){
    console.log("hace frio")
}
else if(temperatura <=25) {
    console.log("templado")
}
else {
    console.log ("caluroso")}


// Dias de la semana


let semana = 4;

switch (semana) {
    case 1:
        console.log ("lunes") 
        break;
    case 2:
        console.log("martes")
         break;
    case 3:
    console.log("miercoles")   
        break;
    case 4:
        console.log("jueves")   
        break;
    case 5:
        console.log("viernes")   
        break;
    case 6:
        console.log("sabado") 
        break;
    case 7:
        console.log("domingo")
        break;


    default:
        console.log("Esta dia no hace parte de la semana")
        break;
}


// POrcentajes



let edad = 60;

let precio = 9000;

if ( edad <= 12) {
    console.log ("Tienes un descuenta del 50%")
    console.log ("tu precio final es  " + precio *(50/100))
}

else if( edad >= 60 ){
    console.log("Tienes un descuento del 30%")
    console.log ("Tu prpecio final es " + precio * (30/100) )
}
else{
    console.log ("No tienes descuento")
}
