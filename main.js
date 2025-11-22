let botonDeCerrar = document.getElementById("botonDeCerrar")
let cuadro = document.getElementById("oculto")
let alerta = document.getElementById("alerta")

alerta.addEventListener("click", ()=>{
    cuadro.style.display = "flex";
})
botonDeCerrar.addEventListener("click", ()=>{
    cuadro.style.display= "none"
})
/* Esto es para cerrarlo de cualquier lugar haciendo click */
cuadro.addEventListener("click",(event)=>{
    if(event.target === cuadro){
        cuadro.style.display= "none"
    }
})

/* Barra de busqueda funcional */
let barra = document.getElementById("barra");
let escribe = document.getElementById("modelo")
let ejemplos = ['WATCH FIT 4', 'WATCH 5', 'WATCH GT 3', 'WATCH GT 2']

barra.addEventListener("input",()=>{
    let textos = barra.value
    escribe.innerHTML = "";
    if (textos === ""){ /* Texto es esctrictamente igual a (VACIO), limpiala barra de busqueda. */
        escribe.style.display= "none"
        return;
    }
    let resultados = ejemplos.filter((escribe)=>{
        return escribe.toLocaleLowerCase().includes(textos.toLocaleLowerCase())
    })
    if(resultados.length=== 0){
        escribe.style.display= "none"
    }
     
    console.log(resultados);
      resultados.forEach((agregar)=>{
        escribe.innerHTML += `<p>${agregar}</p> `
    })

})  

/* Cambiar marco de imagen */
let imagenPrincipal= document.getElementById("imagenPrincipal");
let relojVerde = document.getElementById("cambioColoresVerde");
let relojBlanca = document.getElementById("cambioColoresBlanco");
let relojNegro = document.getElementById("cambioColoresNegro");


relojVerde.addEventListener("click",()=>{
    imagenPrincipal.classList.add("fade-in");
    imagenPrincipal.src ="./images/descarga (2).jpg"

    setTimeout(()=>{
        imagenPrincipal.classList.remove("fade-in")
    },500)
})

relojBlanca.addEventListener("click",()=>{
    imagenPrincipal.classList.add("fade-in")
        imagenPrincipal.src ="./images/ChatGPT Image 2 nov 2025, 20_00_54.png"

        setTimeout(()=>{
            imagenPrincipal.classList.remove("fade-in")
        },500)
})
relojNegro.addEventListener("click",()=>{
    imagenPrincipal.classList.add("fade-in")
    imagenPrincipal.src="./images/ChatGPT Image 2 nov 2025, 20_00_07.png"

    setTimeout(()=>{
        imagenPrincipal.classList.
        
        remove("fade-in")
    },500)
})

/* Mensaje de confirmacion de mail */
let mail = document.getElementById("input-mail");
let botonDeSus = document.getElementById("input-boton");
let alertaDeMensaje = document.getElementById("mensaje-alerta");

botonDeSus.addEventListener("click",()=>{
    let puestoMail = mail.value;

    if(puestoMail === ""){
        alertaDeMensaje.innerHTML= "Error el correo esta vacio"
            mail.value="";
    }else if (!puestoMail.includes("@") || !puestoMail.includes(".")){
        alertaDeMensaje.innerHTML = "Porfavor vuelva a ingresarlo."
    
    } else{
        alertaDeMensaje.innerHTML="¡Gracias por suscribirte!"
        mail.value= "";

    }
})   

/* Cuenta regresiva */

let cuenta = document.getElementById("regresivo");

let lanzamiento = new Date("2026-01-10");
setInterval(()=>{
    let actual = new Date()
    let diferencia = lanzamiento - actual
    let dias = Math.floor(diferencia / (1000 * 60 * 60 * 24))
    let horas = Math.floor(diferencia % (1000 * 60 * 60 * 24) / (1000 * 60 * 60 )) 
    let minutos = Math.floor(diferencia % (1000 * 60 * 60) / (1000 * 60))
    let segundos = Math.floor(diferencia % (1000 * 60) / 1000)

    cuenta.innerHTML = `${dias}Dias ${horas}Horas ${minutos}Minutos ${segundos}Segundos`
},1000)

/* Scroll hacia abajo */
/* window.addEventListener("scroll", ()=>{
 let vista = Element.getBoundingClientRect()
 if(vista.top <window.innerHeight&& vista.bottom >0){

    vista.classList.add("visible-scroll")
 }
})   */