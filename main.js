// =============================================================================
// Proyecto : Tercera Entrega                           Fecha : 22 / 09 / 2026 
// Alumno : Diez Marin Gonzalo 
// Curso : JavaScript / Backend - CoderHouse            Comision : 94820
// =============================================================================
// PROGRAMA DE CALCULADOR DE CUOTAS - Parte 2
// =============================================================================

let monto = parseFloat(prompt('Ingrese un monto menos a 200.000')) ;
const validacionMonto = (monto) => {
    while ( monto >= 200000 || monto <= 0){
        alert("El valor excede el monto de la Financiacion") ;
        monto = parseFloat(prompt('Ingrese un monto menos a 200.000')) ;
    }
    return monto;
}
monto = validacionMonto(monto);
let cuotas = parseInt(prompt("Ingrese la cantidad de cuotas deseadas"));
const precio = (monto , cuotas) => {
    return monto / cuotas;
}
let precioCuota = precio(monto , cuotas) ;

const recuentoCuotas = (cuotas, precioCuota) => {
    for (let i = 1; i <= cuotas ; i++) {
        if (i === cuotas) {
            console.log("Felicitaciones, tu cuota de " + precioCuota + "  era tu ultima cuota !") ;
        } else {
            console.log("En el MES " + i + " el precio es " + precioCuota ) ;
        }
    }
}        
console.log("El precio de las CUOTAS es de " + precio(monto, cuotas));
recuentoCuotas(cuotas,precioCuota);