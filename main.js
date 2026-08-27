// =============================================================================
// Proyecto : Segunda Entrega                           Fecha : 16 / 08 / 2026 
// Alumno : Diez Marin Gonzalo 
// Curso : JavaScript / Backend - CoderHouse            Comision : 94820
// =============================================================================
// PROGRAMA DE CALCULADOR DE CUOTAS 
// =============================================================================

let monto = parseFloat(prompt('Ingrese un monto menos a 200.000')) ;
let cuotas = parseInt(prompt("Ingrese la cantidad de cuotas deseadas"));

while ( monto >= 200000 || monto <= 0){
    alert("El valor excede el monto de la Financiacion") ;
        monto = parseFloat(prompt('Ingrese un monto menos a 200.000')) ;
        cuotas = parseInt(prompt("Ingrese la cantidad de cuotas deseadas"));  
}
let precioCuota = monto / cuotas ;
for (let i = 1; i <= cuotas ; i++) {
    if (i === cuotas) {
        console.log("Felicitaciones, tu cuota de " + precioCuota + " esta era tu ultima cuota !") ;
    } else {
        console.log("En el MES " + i + " el precio es " + precioCuota ) ;
    }
}
 
        

