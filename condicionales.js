// // // // let nombre, edad;
// // // // nombre = prompt("Ingrese su nombre ...");
// // // // edad = prompt('Ingrese su edad');
// // // // if (edad >= 18) {
// // // //     document.write('BIENVENIDO ', nombre);
// // // // } else {
// // // //     if (edad < 18) {
// // // //         document.write(nombre, ' es menor de edad');
// // // //     }
// // // //     else {
// // // //         document.write('NO HA INGRESADO DATOS');
// // // //     }
// // // // }

// // // //Dado un numero entre 1 y 5 determine el dia laboral que corresponde 
// // // let dia;
// // // dia = prompt('Ingrese un numero entre 1 y 5');
// // // if (dia == 1) {
// // //     document.write('lunes');
// // // } else if (dia == 2) {
// // //         document.write('martes');
// // //     } else if (dia == 3) {
// // //             document.write('miercoles');
// // //         } else if (dia == 4) {
// // //                 document.write('jueves');
// // //             } else if (dia == 5) {
// // //                     document.write('viernes');
// // //             }else{
// // //                 document.write('ERROR. Numero incorrecto')
// // //             }
// // // UTILIZANDO SWITCH

// // let dia;
// // dia = parseInt(prompt('Ingrese un numero entre 1 y 5'));
// // switch(dia){
// //     case 1: document.write('lunes'); break;
// //     case 2: document.write('martes'); break;
// //     case 3: document.write('miercoles'); break;
// //     case 4: document.write('jueves'); break;
// //     case 5: document.write('viernes'); break;
// //     default: document.write('numero incorrecto'); break;
// // }
// // CONDICIONALES  CON EL OPERARDOR && 
// let notaPractica, notaTeorica, notaDefinitiva;
// notaPractica =parseFloat(prompt('Ingrese nota Practica'));
// notaTeorica=parseFloat(prompt('Ingrese nota Teorica'));
// if(notaPractica>=4 && notaTeorica>=4){
// notaDefinitiva =notaTeorica*0.65 + notaPractica*0.35;
// }else{
//     notaDefinitiva =0;
// }
// document.write('Nota Definitiva:'+ notaDefinitiva);
// let ventas,cantidad, comision;
// ventas = prompt('Ingrese  valor en ventas');
// cant = prompt('Ingrese  cantidad de autos');
// if(ventas>500000000 || cantidad > 10){
//     comision = ventas * 0.025;
// }
// else{comision = 0; }
// document.write('comision: $ '+ comision);

