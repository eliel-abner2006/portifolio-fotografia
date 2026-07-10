/* ======================================
      LUARTE DA FOTOGRAFIA
      SCRIPT.JS COMPLETO
====================================== */


/* ===============================
   HEADER AO ROLAR
================================ */

const header = document.querySelector("header");


window.addEventListener("scroll",()=>{

    if(header){

        if(window.scrollY > 80){

            header.classList.add("ativo");

        }else{

            header.classList.remove("ativo");

        }

    }

});




/* ===============================
   MENU MOBILE
================================ */


const nav = document.querySelector("nav");

const lista = document.querySelector("nav ul");


if(nav && lista){


    const menuBtn = document.createElement("div");


    menuBtn.classList.add("menu-mobile");


    menuBtn.innerHTML = `

    <i class='bx bx-menu'></i>

    `;


    nav.appendChild(menuBtn);



    menuBtn.addEventListener("click",()=>{


        lista.classList.toggle("mostrar");


    });



    lista.querySelectorAll("a")
    .forEach(link=>{


        link.addEventListener("click",()=>{

            lista.classList.remove("mostrar");

        });


    });


}







/* ===============================
   SCROLL SUAVE
================================ */


document.querySelectorAll('a[href^="#"]')
.forEach(link=>{


link.addEventListener("click",(e)=>{


const id =
link.getAttribute("href");


const destino =
document.querySelector(id);



if(destino){


e.preventDefault();



destino.scrollIntoView({

behavior:"smooth"

});


}



});


});








/* ===============================
   ANIMAÇÕES SCROLL
================================ */


const elementosAnimar = document.querySelectorAll(

".card, .foto, .depoimento, .numero, .sobre-img, .sobre-texto, .titulo"

);



elementosAnimar.forEach(item=>{


item.style.opacity="0";

item.style.transform="translateY(40px)";

item.style.transition=".8s";


});





function animarScroll(){


elementosAnimar.forEach(item=>{


const topo =
item.getBoundingClientRect().top;


const altura =
window.innerHeight * .85;



if(topo < altura){


item.style.opacity="1";

item.style.transform="translateY(0)";


}



});


}



window.addEventListener(
"scroll",
animarScroll
);


animarScroll();






/* ===============================
   CONTADORES
================================ */


const numeros =
document.querySelectorAll(".numero h2");



let iniciado=false;



function iniciarContador(){


if(iniciado) return;



const area =
document.querySelector(".numeros");



if(!area) return;



const posicao =
area.getBoundingClientRect().top;



if(posicao <
window.innerHeight){


iniciado=true;



numeros.forEach(numero=>{


let valor =
numero.innerText;


let final =
parseInt(valor);



let inicio=0;



let intervalo =
setInterval(()=>{


inicio += Math.ceil(final/50);



if(inicio >= final){

inicio=final;

clearInterval(intervalo);

}



numero.innerText =
inicio+"+";



},30);



});



}


}



window.addEventListener(
"scroll",
iniciarContador
);






/* ===============================
   LIGHTBOX GALERIA
================================ */


const imagens =
document.querySelectorAll(".foto img");



imagens.forEach(img=>{


img.addEventListener("click",()=>{


const caixa =
document.createElement("div");



caixa.className="lightbox";



caixa.innerHTML=`

<span class="fechar-lightbox">
×
</span>

<img src="${img.src}">

`;



document.body.appendChild(caixa);



document
.querySelector(".fechar-lightbox")
.onclick=()=>{

caixa.remove();

};



caixa.addEventListener(
"click",
(e)=>{


if(e.target === caixa){

caixa.remove();

}


});



});



});






/* ===============================
   BOTÃO VOLTAR AO TOPO
================================ */


const topo =
document.createElement("a");


topo.href="#";

topo.className="voltar";

topo.innerHTML=

`<i class='bx bx-chevron-up'></i>`;



document.body.appendChild(topo);



window.addEventListener("scroll",()=>{


if(window.scrollY > 500){


topo.style.display="flex";


}else{


topo.style.display="none";


}



});







/* ===============================
   FORMULÁRIO WHATSAPP
================================ */


const form =
document.querySelector(".contato form");



if(form){


form.addEventListener(
"submit",
(e)=>{


e.preventDefault();



const campos =
form.querySelectorAll("input");



let nome =
campos[0].value;



let email =
campos[1].value;



let telefone =
campos[2].value;



let texto=

`Olá, sou ${nome}.
Gostaria de solicitar um orçamento de um ensaio fotografico.

Email:
${email}

WhatsApp:
${telefone}`;



const numeroWhatsapp =

"5531992543383";



window.open(

"https://wa.me/"
+numeroWhatsapp+
"?text="
+encodeURIComponent(texto),

"_blank"

);



});


}






/* ===============================
   ANO AUTOMÁTICO
================================ */


const copyright =
document.querySelector(".copy");



if(copyright){


copyright.innerHTML =

`© ${new Date().getFullYear()} Luarte da Fotografia. Todos os direitos reservados.`;


}






/* ===============================
   MENU MOBILE CSS CONTROL
================================ */


const estilo =
document.createElement("style");


estilo.innerHTML=`


.menu-mobile{

display:none;

font-size:35px;

color:#df8eaf;

cursor:pointer;

}



@media(max-width:768px){


.menu-mobile{

display:block;

}


nav ul{

position:absolute;

top:90px;

left:0;

width:100%;

background:white;

flex-direction:column;

align-items:center;

padding:30px;

display:none;

}


nav ul.mostrar{

display:flex;

}


}


.voltar{

position:fixed;

right:25px;

bottom:100px;

width:45px;

height:45px;

background:#df8eaf;

color:white;

border-radius:50%;

display:none;

align-items:center;

justify-content:center;

font-size:25px;

z-index:999;


}



.lightbox{

position:fixed;

inset:0;

background:rgba(0,0,0,.9);

display:flex;

align-items:center;

justify-content:center;

z-index:9999;


}



.lightbox img{

max-width:90%;

max-height:90%;

border-radius:20px;


}



.fechar-lightbox{

position:absolute;

top:30px;

right:40px;

font-size:50px;

color:white;

cursor:pointer;


}



`;



document.head.appendChild(estilo);