document.querySelector("#primeraPagina").style.display = "block"
document.querySelector("#navComprador").style.display = "none"
document.querySelector("#navAdmin").style.display = "none"
document.querySelector("#registroCompradores").style.display = "none"
document.querySelector("#ingresoSistema").style.display = "none"
document.querySelector("#compraProductos").style.display = "none"
document.querySelector("#verListaComprasLogeado").style.display = "none"
document.querySelector("#verProductosOferta").style.display = "none"
document.querySelector("#listaAprobacionCompras").style.display = "none"
document.querySelector("#crearProductos").style.display = "none"
document.querySelector("#administrarProductos").style.display = "none"
document.querySelector("#informe").style.display = "none"
document.querySelector("#footer").style.display = "none"
// ir a primera pagina
document.querySelector("#btnIrPrimeraPagina").addEventListener("click", mostrarSecccionPrimera)
        function mostrarSecccionPrimera(){
            document.querySelector("#primeraPagina").style.display = "block"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
}
//Seccion Iniciar sesion 
document.querySelector("#btnIrInicioSesion").addEventListener("click", mostrarSecccionInicioSesion)

function mostrarSecccionInicioSesion(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "block"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
}
// seccion Registro
document.querySelector("#btnIrRegistroUsuario").addEventListener("click", mostrarSecccionRegistro)

function mostrarSecccionRegistro(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "block"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
}
// volver a inicio
document.querySelector("#irPrimeraPagina").addEventListener("click", volverInicio)
        function volverInicio(){
            document.querySelector("#primeraPagina").style.display = "block"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
}
//seccion Compra Productos
document.querySelector("#btnCompProductos").addEventListener("click", mostrarSecccionCompraProductos)

function mostrarSecccionCompraProductos(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "block"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "block"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
            document.querySelector("#footer").style.display = "block"
}
//seccion Comprador Logeado Ver compras
document.querySelector("#btnComprasUsuarioLogeado").addEventListener("click", mostrarSecccionListaComprasComprador)

function mostrarSecccionListaComprasComprador(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "block"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "block"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
            document.querySelector("#footer").style.display = "block"
}

//seccion Productos oferta 
document.querySelector("#btnCompOfertas").addEventListener("click", mostrarSecccionOfertas)

function mostrarSecccionOfertas(){
    verProductosOferta()
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "block"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "block"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
            document.querySelector("#footer").style.display = "block"
}
// cerrar sesion Usuario
document.querySelector("#cierreSesionComp").addEventListener("click", cierreSesionComp)
        function cierreSesionComp(){
            document.querySelector("#primeraPagina").style.display = "block"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
}

// seccion administrar Compras
document.querySelector("#btnSecAdminListadoCompras").addEventListener("click", mostrarSeccionListaCompras)

function mostrarSeccionListaCompras(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "block"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "block"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
            document.querySelector("#footer").style.display = "block"
}
// seccion Crear Productos
document.querySelector("#btnSecAdminCrear").addEventListener("click", mostrarSeccionCrearProductos)

function mostrarSeccionCrearProductos(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "block"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "block"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
            document.querySelector("#footer").style.display = "block"
}
// seccion Administrar Prodcutos
document.querySelector("#btnSecAdminAdministrarProductos").addEventListener("click", mostrarSeccionAdministrarProdcutos)

function mostrarSeccionAdministrarProdcutos(){
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "block"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "block"
            document.querySelector("#informe").style.display = "none"
            document.querySelector("#footer").style.display = "block"
}
// seccion Informe ganancias
document.querySelector("#btnSecAdminInforme").addEventListener("click", mostrarSeccionInforme)

function mostrarSeccionInforme(){
    armarInforme()
            document.querySelector("#primeraPagina").style.display = "none"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "block"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "block"
            document.querySelector("#footer").style.display = "block"
}
// cerrar sesion Administrador
document.querySelector("#cierreSesionAdmin").addEventListener("click", cierreSesionAdmin)
        function cierreSesionAdmin(){
            document.querySelector("#primeraPagina").style.display = "block"
            document.querySelector("#navComprador").style.display = "none"
            document.querySelector("#navAdmin").style.display = "none"
            document.querySelector("#registroCompradores").style.display = "none"
            document.querySelector("#ingresoSistema").style.display = "none"
            document.querySelector("#compraProductos").style.display = "none"
            document.querySelector("#verListaComprasLogeado").style.display = "none"
            document.querySelector("#verProductosOferta").style.display = "none"
            document.querySelector("#listaAprobacionCompras").style.display = "none"
            document.querySelector("#crearProductos").style.display = "none"
            document.querySelector("#administrarProductos").style.display = "none"
            document.querySelector("#informe").style.display = "none"
}

class Usuario {

    constructor(nombre, apellido, nombreUsuario, contraseña, numTarjeta, cvc, saldo, id){
        this.nombre = nombre;
        this.apellido = apellido;
        this.nombreUsuario = nombreUsuario
        this.contraseña = contraseña
        this.numTarjeta = numTarjeta
        this.cvc = cvc
        this.saldo = saldo
        this.id = id
    }
}

class Producto {

    constructor(id,nombre, precio, descripcion, imagen, stock, estado, oferta){
        this.id = id
        this.nombre = nombre
        this.precio = precio
        this.descripcion = descripcion
        this.imagen = imagen
        this.stock = stock 
        this.estado = estado
        this.oferta = oferta
    }
}

class Compra {
    constructor (id, nombreComprador, nombreProd, unidades, montoTotal, montoDisponible, estado){
        this.id = id
        this.nombreComprador = nombreComprador
        this.nombreProd = nombreProd 
        this.unidades = unidades
        this.montoTotal = montoTotal
        this.montoDisponible = montoDisponible
        this.estado = estado
    }
}
class Sistema{
    constructor(){
        this.usuarios = [
            new Usuario("Diego", "Lopez", "dlopez", "Dl1500","","","", 0),
            new Usuario("Richard", "Perez", "Rperez", "Rp1234","","","", 0),
            new Usuario("Camila", "Perez", "cperez", "Cp4321","","","", 0),
            new Usuario("Micaela", "Gomez", "mgomez", "Mg1234","","","", 0),
            new Usuario("Juan", "Suarez", "jsuarez", "Js2345","","","", 0),
            new Usuario("Emiliano", "Laborda", "elaborda", "El2000", "5552-9837-4487-5475", "543", 3000, 1),
            new Usuario("Diego", "Martinez", "dmartinez", "Dm5858", "3764-2853-4826-3861", "548", 3000, 2),
            new Usuario("Martin", "Perez", "mperez", "Mp1515", "4438-2315-5858-2693", "748", 3000, 3),
            new Usuario("Pablo", "Jones", "pjones", "Pj2552", "5101-9749-7849-3875", "898", 3000, 4),
            new Usuario("Juan", "Dominguez", "jdominguez", "Jd4745", "5105-3843-8069-7707", "549", 3000, 5),
        ];
        this.productos = [
            new Producto("PROD_ID_1","Pelota Tenis", 300, "Pelota de Tenis Oficial", '<img src="/Multimedia/PelotaTenis.jpg"/>' , 10, "activo", "si"),
            new Producto("PROD_ID_2", "Pelota Futbol", 400, "Pelota de futbol blanca y negra", '<img src="/Multimedia/PelotaFutbol.jpg"/>' , 4,"activo", "si"),
            new Producto("PROD_ID_3", "Camiseta Training", 500,"Remera de manga corta para entrenamiento blanca", '<img src="/Multimedia/CamisetaTraining.jpg"/>', 10, "activo", "no"),
            new Producto("PROD_ID_4", "Campera Training", 800,"Campera para entrenamiento negra", '<img src="/Multimedia/CamperaTraining.jpg"/>', 10, "pausado", "si"),
            new Producto("PROD_ID_5", "Caramañola", 200,"Caramañola deportiva 950ml", '<img src="/Multimedia/Caramañola.jpg"/>', 10, "activo", "no"),
            new Producto("PROD_ID_6", "Pelota Basket", 400,"Pelota de Basket con inflador de regalo", '<img src="/Multimedia/PelotaBasket.jpg"/>', 10, "activo", "no"),
            new Producto("PROD_ID_7", "Pelota Futbol Americano", 400,"Pelota de Futbol Americano Sherrin", '<img src="/Multimedia/PelotaFutbolAmericano1.jpg"/>', 10, "activo", "si"),
            new Producto("PROD_ID_8", "Bolso", 750,"Bolso deportivo Azul y negro", '<img src="/Multimedia/Bolso.jpeg"/>', 8, "activo", "no"),
            new Producto("PROD_ID_9", "Bicicleta", 2500,"Bicicleta para niño, Talla 12", '<img src="/Multimedia/Bicicleta.jpg"/>', 5, "activo", "no"),
            new Producto("PROD_ID_10", "Mesa Multi juegos", 1200,"Mesa multijuegos intercambiable", '<img src="/Multimedia/MesaMultiJuegos.jpg"/>', 3, "activo", "si"),
        ];
        this.compras = [
            new Compra(1, "elaborda","Pelota Tenis", 2, 600, 2000, "pendiente"),
            new Compra(2, "elaborda","Caramañola", 5, 1000, 3000, "aprobada"),
            new Compra(3, "elaborda","Pelota Tenis", 2, 600, 2000, "pendiente"),
            new Compra(4, "pjones","Pelota Futbol", 2, 800, 3000, "aprobada"),
            new Compra(5, "pjones","Bolso", 2, 1500, 2200, "pendiente"),
            new Compra(6, "elaborda","Pelota Futbol", 1, 400, 2000, "cancelada"),
            new Compra(7, "jdominguez","Bolso", 1, 750, 3000, "aprobada"),
            new Compra(8, "jdominguez","Pelota Futbol", 4, 850, 2250, "pendiente"),
            new Compra(9, "mperez","Pelota Futbol", 5, 850, 3000, "pendiente"),
        ];
    }
        registrarUsuario(nombre, apellido, nombreUsuario, contraseña, numTarjeta, cvc, saldo, id){
            let objNuevoUsuario = new Usuario(nombre, apellido, nombreUsuario, contraseña, numTarjeta, cvc, saldo, id)
            this.usuarios.push(objNuevoUsuario)
        }
        crearProducto(idProximoProducto, nombre, precio, descripcion, Imagen, stock, estado, oferta){
            let objNuevoProducto = new Producto (idProximoProducto,nombre, precio, descripcion, Imagen, stock, estado, oferta)
            this.productos.push(objNuevoProducto)
        }
        crearCompra(id, nombreComprador, nombreProd, unidades, montoTotal, montoDisponible, estado){
            let objNuevaCompra = new Compra(id, nombreComprador, nombreProd, unidades, montoTotal, montoDisponible, estado)
            this.compras.push(objNuevaCompra)
        }crearCompraOferta(nombreComprador, nombreProd, unidades, montoTotal, montoDisponible, estado){
            let objNuevaCompra = new Compra(nombreComprador, nombreProd, unidades, montoTotal, montoDisponible, estado)
            this.compras.push(objNuevaCompra)
        }
        
}

let sistema = new Sistema()
console.log(sistema)
function tomarDatosUsuarioLog(){

}
// registro compradores
document.querySelector("#btnRegistroComprador").addEventListener("click", tomarDatosComprador);

function tomarDatosComprador(){
    document.querySelector("#pMensajeRegistroComp").innerHTML = ""
    let nombreCompCampo = document.querySelector("#txtNombre").value;
    let apellidoCompCampo = document.querySelector("#txtApellido").value;
    let nombreUsuarioCompCampo = document.querySelector("#txtNombreUsuario").value;
    let contraseñaCompCampo = document.querySelector("#txtContraseña").value;
    let numTarjetaCampo = (document.querySelector("#txtNumTarjeta").value);
    let cvcCampo = Number(document.querySelector("#txtCvc").value);
    let saldoInicial = 3000
    let ultimoCompradorReg = sistema.usuarios.length -5
    let idComprador = ultimoCompradorReg +1

    if(nombreCompCampo.length > 0 && apellidoCompCampo.length > 0 && !validarNombreUsuario(nombreUsuarioCompCampo) && !validarContraseña(contraseñaCompCampo) && validarTarjeta(numTarjetaCampo) && cvcCampo > 99 && cvcCampo < 1000){
        sistema.registrarUsuario(nombreCompCampo, apellidoCompCampo, nombreUsuarioCompCampo, contraseñaCompCampo, numTarjetaCampo, cvcCampo, saldoInicial, idComprador)
        document.querySelector("#pMensajeRegistroComp").innerHTML = "Registro exitoso"
        }else {
            document.querySelector("#pMensajeRegistroComp").innerHTML = "Error al validar"
        }
}
function validarNombreUsuario(texto){
    let textoMin = texto.toLowerCase()
    let dev = false
    for(let i = 0; i < sistema.usuarios.length; i++){
        const nombresUsuarios = sistema.usuarios[i].nombreUsuario 
        if(textoMin === nombresUsuarios){
        dev = true;
        break;
        }
    }
    return dev;
}
function validarContraseña(texto){
    let textoMin = texto.toLowerCase()
    let canCaracteres = texto.length
    let mayuscula = 0
    let canNumeros = 0
 
    for(i = 0; i < canCaracteres; i++){
     if(texto.charAt(i) !== textoMin.charAt(i)){
         mayuscula++
     }
     if(isNaN(texto.charAt(i)) === false){
         canNumeros++
     } 
 }
    let minuscula = canCaracteres - mayuscula
    
    if(canCaracteres >= 5 && mayuscula > 0 && minuscula > 0 && canNumeros > 0){
         return false
    }else{
         return true
    }
 
 }
 function validarTarjeta(nroTarjeta){
    let sub1 = nroTarjeta.substring(0, 4)
    let sub2 = nroTarjeta.substring(5, 9)
    let sub3 = nroTarjeta.substring(10, 14)
    let sub4 = nroTarjeta.substring(15, 19)
    nroTarjetaSinGuiones = sub1+sub2+sub3+sub4
    let acumulador = 0;
    let digitoVerificar = nroTarjetaSinGuiones.charAt(nroTarjetaSinGuiones.length - 1);
    let dev = false;
    let cont = 0;
    for (let i = nroTarjetaSinGuiones.length - 2; i >= 0; i--) {
        let valorAcumular = Number(nroTarjetaSinGuiones.charAt(i));
        if (cont % 2 === 0) {
            let duplicado = Number(nroTarjetaSinGuiones.charAt(i)) * 2;
            if (duplicado >= 10) {
                let duplicadoStr = String(duplicado);
                let suma = Number(duplicadoStr.charAt(0)) + Number(duplicadoStr.charAt(1));
                valorAcumular = suma;
            } else {
                valorAcumular = duplicado;
            }
        }
        acumulador += valorAcumular;
        cont++;
    }
    let multiplicado = acumulador * 9;
    let multiplicadoStr = String(multiplicado);
    let digitoVerificador = multiplicadoStr.charAt(multiplicadoStr.length - 1);
    if (digitoVerificar === digitoVerificador) {
        dev = true;
    }
    return dev;
}

//Ingreso Usuario
let objLogeado
document.querySelector("#btnIngresoUsuario").addEventListener("click", ingresoUsuario);

function ingresoUsuario(){
    document.querySelector("#pErrorIngresoUsuario").innerHTML = ""
    let nombreUsuarioCampo = document.querySelector("#txtNombreUsuarioIngreso").value;
    let contraseñaCampo = document.querySelector("#txtContraseñaIngreso").value;
    let usuarioMin = nombreUsuarioCampo.toLowerCase()
    
    for(let i = 0; i < sistema.usuarios.length; i++){
        const nombresUsuarios = sistema.usuarios[i].nombreUsuario.toLowerCase() 
        const contraseñas = sistema.usuarios[i].contraseña 
        if(usuarioMin === nombresUsuarios && contraseñaCampo === contraseñas){
            objLogeado = sistema.usuarios[i]
        break;
        }
    }
    if( validarIngreso(nombreUsuarioCampo, contraseñaCampo)){
            if(objLogeado.id > 0){
                mostrarSecccionCompraProductos()
                verProductosActivos()
            }else{
                mostrarSeccionListaCompras()
                verListaComprasPendientes()
                verListaComprasAprobadas()
                verListaComprasCanceladas()
            }
        }else {
            document.querySelector("#pErrorIngresoUsuario").innerHTML = "Error al ingresar Usuario o contraseña"
            
        }
}
function validarIngreso(usuario, contraseña){
    let usuarioMin = usuario.toLowerCase()
    let dev = false
    for(let i = 0; i < sistema.usuarios.length; i++){
        const nombresUsuarios = sistema.usuarios[i].nombreUsuario.toLowerCase() 
        const contraseñas = sistema.usuarios[i].contraseña 
        if(usuarioMin === nombresUsuarios && contraseña === contraseñas){
        dev = true;
        break;
        }
    }
    return dev;
}
// 3 Compra de Productos



function verProductosActivos(){
    let listaProductosActivos = ""
    for(let i = 0; i < sistema.productos.length; i++){
        const objProducto = sistema.productos[i]
        if(objProducto.estado == "activo" && objProducto.stock > 0){
        listaProductosActivos += `<tr>
        <td>${objProducto.nombre}</td>
        <td>${objProducto.descripcion}</td>
        <td>${objProducto.precio}$</td>
        <td>${objProducto.oferta}</td>
        <td>${objProducto.imagen}</td>
        </tr>`
    }
    }
    document.querySelector("#tblProductosActivos").innerHTML = listaProductosActivos
}
// Crear Compra
let selectProductos = '<select name="">'
for(let i = 0; i < sistema.productos.length; i++){
    const objProducto = sistema.productos[i]
    nombresProductos = objProducto.nombre
    selectProductos += '<option value="'+nombresProductos+'">'+nombresProductos+'</option>'
}
selectProductos += '</select>'
document.querySelector("#slcProdcutos").innerHTML = selectProductos


document.querySelector("#btnComprar").addEventListener("click", crearCompra);
function crearCompra(){
    document.querySelector("#pErorCompraProducto").innerHTML = ""
    let nombreUsuarioComp = objLogeado.nombreUsuario
    let nombreProductoComprado = document.querySelector("#slcProdcutos").value;
    let cantidadComprar = Number(document.querySelector("#txtCantidadComprar").value);
    let precio
    let idUltimaCompra = sistema.compras.length
    let id = idUltimaCompra +1
    for(let i = 0; i < sistema.productos.length; i++){
        const nombreProducto = sistema.productos[i].nombre  
        if(nombreProducto === nombreProductoComprado){
            precio = sistema.productos[i].precio
        break;
        }
    }
    let montoTotal = precio *cantidadComprar
    let saldoTotal = Number(objLogeado.saldo)
    let estado = "pendiente"

        sistema.crearCompra(id, nombreUsuarioComp, nombreProductoComprado, cantidadComprar, montoTotal, saldoTotal, estado)
}

// Usuario Logeado ver listado de compras
document.querySelector("#btnComprasUsuarioLogeado").addEventListener("click", verListaComprasPendientesLogeado);

function verListaComprasPendientesLogeado(){
    informeLogeado()
    let listaComprasPendietesLogeado = ""
    for(let i = 0; i < sistema.compras.length; i++){
        const objCompra = sistema.compras[i]
        if(objCompra.nombreComprador === objLogeado.nombreUsuario && objCompra.estado === "pendiente"){
            listaComprasPendietesLogeado += `<tr>
        <td>${objCompra.nombreProd}</td>
        <td>${objCompra.unidades}</td>
        <td>${objCompra.montoTotal}$</td>
        <td>${objCompra.estado}</td>
        <td><input type="button" value="Cancelar" data-idCancelar="${objCompra.id}" class="cancelarCompra" id="btn${objCompra.id}"></td>
        </tr>`
    }
    }
    document.querySelector("#tblListaComprasPendientesLogeado").innerHTML = listaComprasPendietesLogeado
    let botones = document.querySelectorAll(".cancelarCompra")
    for (let i = 0; i < botones.length; i++){
        botones[i].addEventListener("click", cancelarCompra)
    }
    verListaComprasAprobadasLogeado()
    verListaComprasCanceladasLogeado()
}  
    function cancelarCompra(){
        let idCompra = this.getAttribute("data-idCancelar")
    console.log(idCompra)
    let estadoCancelada = "cancelada"
        for(let i = 0; i < sistema.compras.length; i++){
        const objCompras = sistema.compras[i]
        if(objCompras.id = idCompra && objCompras.estado === "pendiente"){
            objCompras.estado = estadoCancelada 
            break
        }
        }verListaComprasAprobadasLogeado()
        verListaComprasCanceladasLogeado()
        verListaComprasPendientesLogeado()
    }
    // lista compras aprobadas logeado
    function verListaComprasAprobadasLogeado(){
        let listaComprasAprobadasLogeado = ""
        for(let i = 0; i < sistema.compras.length; i++){
            const objCompra = sistema.compras[i]
            if(objCompra.nombreComprador === objLogeado.nombreUsuario && objCompra.estado === "aprobada"){
                listaComprasAprobadasLogeado += `<tr>
            <td>${objCompra.nombreProd}</td>
            <td>${objCompra.unidades}</td>
            <td>${objCompra.montoTotal}$</td>
            <td>${objCompra.estado}</td>
            </tr>`
        }
        }
        document.querySelector("#tblListaComprasAprobadasLogeado").innerHTML = listaComprasAprobadasLogeado
    }  
// lista compras cancelada logeado
function verListaComprasCanceladasLogeado(){
    let listaComprasCacneladasLogeado = ""
    for(let i = 0; i < sistema.compras.length; i++){
        const objCompra = sistema.compras[i]
        if(objCompra.nombreComprador === objLogeado.nombreUsuario && objCompra.estado === "cancelada"){
            listaComprasCacneladasLogeado += `<tr>
        <td>${objCompra.nombreProd}</td>
        <td>${objCompra.unidades}</td>
        <td>${objCompra.montoTotal}$</td>
        <td>${objCompra.estado}</td>
        </tr>`
    }
    }
    document.querySelector("#tblListaComprasCanceladaLogeado").innerHTML = listaComprasCacneladasLogeado
}
    //informe logeado
    function informeLogeado(){
        let montoTotalGastadoLog = 0
        document.querySelector("#pInformeComprasAprobadas").innerHTML =""
        for(let i = 0; i < sistema.compras.length; i++){
            const objCompras = sistema.compras[i]
            if(objCompras.nombreComprador === objLogeado.nombreUsuario && objCompras.estado === "aprobada"){ 
            montoTotalGastadoLog = objCompras.montoTotal
        }
        }
        let saldoDisponibleLog = objLogeado.saldo - montoTotalGastadoLog
            document.querySelector("#pInformeComprasAprobadas").innerHTML = `El monto total gastado es: ${montoTotalGastadoLog}$ <br>
                                                                             El saldo disponible es ${saldoDisponibleLog}$`
    }

// 5 Ver Productos en Oferta

function verProductosOferta(){
    let listaProductosOferta = ""
    for(let i = 0; i < sistema.productos.length; i++){
        const objProducto = sistema.productos[i]
        if(objProducto.estado == "activo" && objProducto.stock > 0 && objProducto.oferta == "si"){
        listaProductosOferta += `<tr>
        <td>${objProducto.nombre}</td>
        <td>${objProducto.descripcion}</td>
        <td>${objProducto.precio}$</td>
        <td>${objProducto.oferta}</td>
        <td>${objProducto.imagen}</td>
        <td></td>
        </tr>`
    }
    }
    document.querySelector("#tblProductosOferta").innerHTML = listaProductosOferta
}
    let selectProductosOferta = '<select name="">'
for(let i = 0; i < sistema.productos.length; i++){
    const objProducto = sistema.productos[i]
    nombresProductos = objProducto.nombre
    if(objProducto.estado == "activo" && objProducto.stock > 0 && objProducto.oferta == "si"){
    selectProductosOferta += '<option value="'+nombresProductos+'">'+nombresProductos+'</option>'
    }
}
selectProductos += '</select>'
document.querySelector("#slcProdcutosOferta").innerHTML = selectProductosOferta


document.querySelector("#btnComprarOferta").addEventListener("click", crearCompraOf);
function crearCompraOf(){
    document.querySelector("#pErrorCompraOferta").innerHTML = ""
    let nombreUsuarioComp = objLogeado.nombreUsuario
    let nombreProductoComprado = document.querySelector("#slcProdcutosOferta").value;
    let cantidadComprar = Number(document.querySelector("#txtCantidadComprarOferta").value);
    let precio
    let idUltimaCompra = sistema.compras.length
    let id = idUltimaCompra +1
    for(let i = 0; i < sistema.productos.length; i++){
        const nombreProducto = sistema.productos[i].nombre  
        if(nombreProducto === nombreProductoComprado){
            precio = sistema.productos[i].precio
        break;
        }
    }
    let montoTotal = precio *cantidadComprar
    let saldoTotal = Number(objLogeado.saldo)
    let estado = "pendiente"

        sistema.crearCompra(id, nombreUsuarioComp, nombreProductoComprado, cantidadComprar, montoTotal, saldoTotal, estado)
}


// 7 listado y aprobacion de compras

document.querySelector("#btnSecAdminListadoCompras").addEventListener("click", verListaComprasPendientes);

function verListaComprasPendientes(){
    let listaComprasPendientes = ""
    for(let i = 0; i < sistema.compras.length; i++){
        const objCompra = sistema.compras[i]
        if(objCompra.estado == "pendiente"){
        listaComprasPendientes += `<tr>
        <td>${objCompra.nombreComprador}</td>
        <td>${objCompra.nombreProd}</td>
        <td>${objCompra.unidades}</td>
        <td>${objCompra.montoTotal}$</td>
        <td>${objCompra.montoDisponible}$</td>
        <td>${objCompra.estado}</td>
        <td><input type="button" value="Aprobar" data-idModificar="${objCompra.id}" class="modificar" id="btn${objCompra.id}"></td>
        </tr>`
    }
    }
    document.querySelector("#tblListaComprasPendientes").innerHTML = listaComprasPendientes
    let botones = document.querySelectorAll(".modificar")
    for (let i = 0; i < botones.length; i++){
        botones[i].addEventListener("click", finalizarCompra)
    }
} 
// function Aprobar compras
function finalizarCompra(){
    let idCompra = this.getAttribute("data-idModificar")
    console.log(idCompra)
    let iProducto = 0
    let iUsuario = 0
    let pausar = "pausado"
    let nombreProductoCompra = sistema.compras[idCompra-1].nombreProd
    let nombreUsuarioCompra = sistema.compras[idCompra-1].nombreComprador

    if(devolverSaldoUsuario(nombreUsuarioCompra) >= sistema.compras[idCompra-1].montoTotal && devolverStockProdcuto(nombreProductoCompra) >= sistema.compras[idCompra-1].unidades && devolverEstadoProducto(nombreProductoCompra) == "activo"){
        sistema.compras[idCompra-1].estado = "aprobada"
        for (let i = 0; i < sistema.usuarios.length; i++) {
            const objUsuario = sistema.usuarios[i];
            if(objUsuario.nombreUsuario == nombreUsuarioCompra){
                    iUsuario = i
    }
    }
        sistema.usuarios[iUsuario].saldo -= sistema.compras[idCompra-1].montoTotal
        sistema.compras[idCompra-1].montoDisponible -= sistema.compras[idCompra-1].montoTotal
        for (let i = 0; i < sistema.productos.length; i++) {
            const objProdcuto = sistema.productos[i];
            if(objProdcuto.nombre == nombreProductoCompra){
                iProducto = i
            }
            }
        sistema.productos[iProducto].stock -= sistema.compras[idCompra-1].unidades

        if(sistema.productos[iProducto].stock < 1){
            sistema.productos[iProducto].estado = pausar
        }
        verListaComprasPendientes();
        verListaComprasAprobadas();
        verListaComprasCanceladas()
    }else{
        sistema.compras[idCompra-1].estado = "cancelada"
        verListaComprasPendientes();
        verListaComprasAprobadas();
        verListaComprasCanceladas()
    }

}

// devolver Stock Producto
function devolverStockProdcuto(nombreProducto){
    for (let i = 0; i < sistema.productos.length; i++) {
        const objProdcuto = sistema.productos[i];
        if(objProdcuto.nombre == nombreProducto){
            return objProdcuto.stock    
    }
    }
}
// devolver Saldo disponible Usuario
function devolverSaldoUsuario(nombreUsuario){
    for (let i = 0; i < sistema.usuarios.length; i++) {
        const objUsuario = sistema.usuarios[i];
        if(objUsuario.nombreUsuario == nombreUsuario){
            return objUsuario.saldo    
    }
    }
}
// devolver estado producto
function devolverEstadoProducto(nombreProducto){
    for (let i = 0; i < sistema.productos.length; i++) {
        const objProdcuto = sistema.productos[i];
        if(objProdcuto.nombre == nombreProducto){
            return objProdcuto.estado    
    }
    }
}







document.querySelector("#btnSecAdminListadoCompras").addEventListener("click", verListaComprasAprobadas);

function verListaComprasAprobadas(){
    let listaComprasAprobadas = ""
    for(let i = 0; i < sistema.compras.length; i++){
        const objCompras = sistema.compras[i]
        if(objCompras.estado == "aprobada"){
        listaComprasAprobadas += `<tr>
        <td>${objCompras.nombreComprador}</td>
        <td>${objCompras.nombreProd}</td>
        <td>${objCompras.unidades}</td>
        <td>${objCompras.montoTotal}$</td>
        <td>${objCompras.montoDisponible}$</td>
        <td>${objCompras.estado}</td>
        </tr>`
    }
    }
    document.querySelector("#tblListaComprasAprobadas").innerHTML = listaComprasAprobadas
}


document.querySelector("#btnSecAdminListadoCompras").addEventListener("click", verListaComprasCanceladas);

function verListaComprasCanceladas(){
    let listaComprasCanceladas = ""
    for(let i = 0; i < sistema.compras.length; i++){
        const objCompras = sistema.compras[i]
        if(objCompras.estado == "cancelada"){
        listaComprasCanceladas += `<tr>
        <td>${objCompras.nombreComprador}</td>
        <td>${objCompras.nombreProd}</td>
        <td>${objCompras.unidades}</td>
        <td>${objCompras.montoTotal}$</td>
        <td>${objCompras.montoDisponible}$</td>
        <td>${objCompras.estado}</td>
        </tr>`
    }
    }
    document.querySelector("#tblListaComprasCanceladas").innerHTML = listaComprasCanceladas
}


// 8 Crear Productos 

document.querySelector("#btnCrearProducto").addEventListener("click", tomarDatosProducto);

function tomarDatosProducto(){
    document.querySelector("#pErrorCrearProducto").innerHTML = ""
    let nombreProducto = document.querySelector("#txtNombreProducto").value;
    let precioProducto = Number(document.querySelector("#txtPrecioProducto").value);
    let descripcionProducto = document.querySelector("#txtDescripcionProducto").value;
    let foto = document.querySelector("#fileFoto").value;
    let ruta = foto.substring(foto.lastIndexOf("\\") +1)
    let imagen = `<img src="/Multimedia/${ruta}"/>`
    let stockProducto = Number(document.querySelector("#txtStockProducto").value);
    let estado = "activo"
    let oferta = "no"
    let idProximoProducto = "PROD_ID_"+ Number(sistema.productos.length +1)
    if(nombreProducto.length > 0 && descripcionProducto.length > 0 && !isNaN(precioProducto) && precioProducto > 0 && !isNaN(stockProducto) && stockProducto > 0){
        sistema.crearProducto(idProximoProducto ,nombreProducto, precioProducto, descripcionProducto, imagen, stockProducto, estado, oferta)
        }else {
            document.querySelector("#pErrorRegistroComp").innerHTML = "Error al validar"
        }
}

// 9 Administrar productos

document.querySelector("#btnSecAdminAdministrarProductos").addEventListener("click", listarProductos);

function listarProductos(){
    let listaProductos = ""
    for(let i = 0; i < sistema.productos.length; i++){
        const objProducto = sistema.productos[i]
        listaProductos += `<tr>
        <td>${objProducto.id}</td>
        <td>${objProducto.nombre}</td>
        <td>${objProducto.precio}$</td>
        <td>${objProducto.descripcion}</td>
        <td>${objProducto.imagen}</td>
        <td>${objProducto.stock}</td>
        <td><input type="number" id="stockProd${objProducto.id}">
        <input type="button" value="modificar" class="modificarStock" data-modificar="${objProducto.id}" id="btnStockProd${objProducto.id}"></td>
        <td>${objProducto.estado}</td>
        <td><input type="button" value="activar" class="activarProd" data-activarProd="${objProducto.id}" id="btnActivar${objProducto.id}"><br>
        <input type="button" value="pausar" class="pausarProd" data-pausarProd="${objProducto.id}" id="btnPausar${objProducto.id}"></td>
        <td>${objProducto.oferta}</td>
        <td><input type="button" value="Poner en Oferta" class="activarOferta" data-activarOf="${objProducto.id}" id="btnSi${objProducto.id}">
        <input type="button" value="Quitar Oferta" class="quitarOferta" data-quitarOf="${objProducto.id}" id="btnNo${objProducto.id}"></td>
        </tr>`
    }
    document.querySelector("#tblProductos").innerHTML = listaProductos
    let btnModificar = document.querySelectorAll(".modificarStock");
    for (let i = 0; i < btnModificar.length; i++) {
            btnModificar[i].addEventListener("click", modificarStock)
    }
    let btnActivarProd = document.querySelectorAll(".activarProd");
    for (let i = 0; i < btnActivarProd.length; i++) {
            btnActivarProd[i].addEventListener("click", activarProducto)
    }
    let btnPausarProd = document.querySelectorAll(".pausarProd");
    for (let i = 0; i < btnPausarProd.length; i++) {
            btnPausarProd[i].addEventListener("click", pausarProducto)
    }
    let btnActivarOferta = document.querySelectorAll(".activarOferta");
    for (let i = 0; i < btnActivarOferta.length; i++) {
            btnActivarOferta[i].addEventListener("click", activarOferta)
    }
    let btnQuitarOferta = document.querySelectorAll(".quitarOferta");
    for (let i = 0; i < btnQuitarOferta.length; i++) {
            btnQuitarOferta[i].addEventListener("click", quitarOferta)
    }
}
// function modificar Stock
function modificarStock(){
    let idMod = this.getAttribute("data-modificar");
    console.log(idMod)
    let nuevoStockProducto = Number(document.querySelector("#stockProd" + idMod).value);
    for(let i = 0; i < sistema.productos.length; i++){
            if(sistema.productos[i].id == idMod){
                sistema.productos[i].stock = nuevoStockProducto
                if(nuevoStockProducto < 1){
                    sistema.productos[i].estado = "pausado"
            }
            }
    }
      /*"    }cambiarEstado()
    cambiarOfertaProd()
    }*/
   listarProductos()
}
// function Activar producto
function activarProducto(){
    let activar  = "activo"
    let idMod = this.getAttribute("data-activarProd");
    for(let i = 0; i < sistema.productos.length; i++){
        if(sistema.productos[i].id == idMod){
            if(sistema.productos[i].estado = "pausado"){
                sistema.productos[i].estado = activar
            }
        }
    }
   listarProductos()
}
// function pausar producto
function pausarProducto(){
    let pausar  = "pausado"
    let idMod = this.getAttribute("data-pausarProd");
    for(let i = 0; i < sistema.productos.length; i++){
        if(sistema.productos[i].id == idMod){
            if(sistema.productos[i].estado = "activo"){
                sistema.productos[i].estado = pausar
            }
        }
    }
   listarProductos()
}

// function activar oferta
function activarOferta(){
    let activar = "si"
    let idMod = this.getAttribute("data-activarOf");
    for(let i = 0; i < sistema.productos.length; i++){
        if(sistema.productos[i].id == idMod){
            if(sistema.productos[i].oferta = "no"){
                sistema.productos[i].oferta = activar
            }
        }
    }
   listarProductos()
}
// function activar oferta
function quitarOferta(){
    let quitar = "no"
    let idMod = this.getAttribute("data-quitarOf");
    for(let i = 0; i < sistema.productos.length; i++){
        if(sistema.productos[i].id == idMod){
            if(sistema.productos[i].oferta = "si"){
                sistema.productos[i].oferta = quitar
            }
        }
    }
   listarProductos()
}

// 10 Informe ventas y ganancia.

function armarInforme() {
    
    let informe = ""
    let gananciaTotal = obtenerGanancia()
    for (let i = 0; i < sistema.productos.length; i++) {
        const objProducto = sistema.productos[i];
        
        let cantVentasProdcuto = obtenerCantidadVentasProd(objProducto.nombre);
        informe += `Del Producto ${objProducto.nombre} se vendieron ${cantVentasProdcuto} unidades. <br>`
        
    }
     document.querySelector("#pInforme").innerHTML = `${informe} <br>  Ganacia total: ${gananciaTotal}$  <br>`
}

function obtenerGanancia(){
    let gananciaTotal = 0
    for(let i = 0; i < sistema.compras.length; i++){
        const objCompras = sistema.compras[i]
        if(objCompras.estado == "aprobada"){
            gananciaTotal += objCompras.montoTotal
        }
    }
    return gananciaTotal
}

function obtenerCantidadVentasProd(nombreProducto) {
    let cantidad = 0;
    let gananciaTotal = 0
    for (let i = 0; i < sistema.compras.length; i++) {
        const objCompras = sistema.compras[i];
        if (objCompras.nombreProd === nombreProducto && objCompras.estado === "aprobada") {
            cantidad += objCompras.unidades;
            gananciaTotal += objCompras.montoTotal
        }
    }
    return cantidad;
}




