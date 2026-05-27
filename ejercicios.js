// // ejercicio1
// let unidad, cantidad, mi, km, mt;
// unidad = parseInt(prompt('Digite 1 para Millas - 2 para Kilometros - 3 para Metros'));
// cantidad = prompt('Digite el valor a convertir');
// switch(unidad){
//     case 1:
//          km = cantidad * 1.6093;
//          mt = cantidad + 1609.34;
//          document.write(cantidad + ' Millas, equivalen a'+ km + 'Kilometros, y a'+ mt + 'Metros');
//          break;
//     case 2: 
//          mi = cantidad + 0.621371;
//          mt = cantidad * 1000;
//          document.write(cantidad + ' kilometros, equivalen a' + mi + 'Millas, y a '+ mt + 'Metros' );
//          break;
    
//     case 3:
//          mi = cantidad * 0.000621371;
//          km = cantidad / 1000;
//          document.write(cantidad + ' Metros, equivalen a' + mi + 'Millas, y a '+ km + 'Kilometros' );
//          break;
        
//     default:
//         document.write('Valor Incorrecto');
//         break;
// }   
// ejercicio2
/*let d1,d2,d3,d4,d5,d6,num,coc;
num= prompt("Digite un numero de 6 cifras");
d6 =num % 10;
coc = Math.trunc(num / 10);
d5 = coc % 10;
coc = Math.trunc(coc/ 10);
d4 = coc % 10;
coc = Math.trunc(coc/ 10);
d3 = coc % 10;
coc = Math.trunc(coc/ 10);
d2 = coc % 10;
coc = Math.trunc(coc/ 10);
d1 = coc % 10
coc = Math.trunc(coc /10 );

document.write('La suma es:' + (d3+d4));
document.write('La multiplicacion es :' + (d1*d6));
document.write('La resta es:' + (d2-d5));*/

/*let caso1, caso2, caso3, caso4;
caso1= '13:19:25';
caso2= '13:19:59';
caso3= '13:59:59';
caso4= '23:59:59';

let Caso1, Caso2, Caso3, Caso4;
Caso1='13:19:25';
Caso2='13:19:59';
Caso3='13:59:59';
Caso4='23:59:59';

let Hora,min,segundos;
const tiempo = Caso3.split(":");
console.log(tiempo);
Hora = (tiempo[0]);
min =(tiempo[1]);
segundos =(tiempo[2]);

if(Hora==23 && min ==59 && segundos==59){
    Hora++; min=0; segundos=0;
}else if (min==59 && segundos==59){
    Hora++; min=0; segundos=0;
}else if (segundos==59){
    min++; segundos==0;
}else{
    segundos++;
}
console.log(Hora+':'+min+':'+segundos);*/

let a, b, c, x1, x2, discriminante;
a = parseFloat(prompt(" valor de a: "));
b = parseFloat(prompt(" Valor de b: "));
c = parseFloat(prompt(" valor de c: "));
discriminante = b *b -( 4 * a * c);
if (discriminante === 0){
    document.write('Solo hay una solución');
    x1 = (-b + Math.sqrt(discriminante)) /2 * a;
    document.write('solución es: ' + x1);
} else if (discriminante>0){
    x1 = (-b + Math.sqrt(discriminante)) /2 * a;
    x2 = (-b - Math.sqrt(discriminante)) /2 * a;
    document.write('solución 1: ' + x1);
    document.write('br')
    document.write('solución 2: ' + x2);
}else{
    document.write('La solucion incluye números imaginarios');
}

