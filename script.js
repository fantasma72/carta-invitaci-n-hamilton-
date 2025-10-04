const btnabrir = document.querySelector("#abrir");
const btncerrar = document.querySelector("#cerrar");

//abrir carta
btnabrir.addEventListener("click", () => {
  const ElementoSuperior = document.querySelector(".superior");
  ElementoSuperior.classList.add("abrir-superior");

  const h1 = document.querySelector("h1");
  const p = document.querySelector("p");
  h1.style.transform = "translateY(-120px)";
  p.style.transform = "translateY(-120px)";
  h1.style.transform = "transform 0.65s ease-in-out";
  p.style.transform = "transform 0.65s ease-in-out";

const IconoCorazon = document.querySelector(".bx");
IconoCorazon.classList.add("bx-rotada");

setTimeout(() => {
    ElementoSuperior.style.zIndex = -1;
    const ElementoMensaje = document.querySelector(".mensaje");
    ElementoMensaje.classList.add("abrir-mensaje");
}, 700);
});

//cerrar carta
btncerrar.addEventListener("click", () => {
    const ElementoSuperior = document.querySelector(".superior");

    const ElementoMensaje = document.querySelector(".mensaje");
    ElementoMensaje.classList.remove("abrir-mensaje");

    setTimeout(() => {
        const h1 = document.querySelector("h1");
        const p = document.querySelector("p");  
        h1.style.transform = "translateY(0px)";
        p.style.transform = "translateY(0px)";

        ElementoSuperior.style.zIndex = 0;
        ElementoSuperior.classList.remove("abrir-superior");

        const IconoCorazon = document.querySelector(".bx");
        IconoCorazon.classList.remove("bx-rotada");
 
    }, 700);
 });