/* Karla Alamillo
Diseño Web */
const fulImgBox = document.getElementById("fulImgBox");
const fulImg = document.getElementById("fulImg");
const gallery = document.getElementById("gallery");

let currentIndex = 0;
let zoom = 1;



const images = [

"Logos/2.png",
"Logos/6.png",
"16.png",
"26.png",
"27.png",
"Logos/28.png",
"Logos/29.png",
"Logos/30.png",
"Logos/31.png",
"Logos/32.png",
"Logos/33.png",
"Logos/34.png",

];



images.forEach((src,index)=>{

let img=document.createElement("img");

img.src=src;

img.onclick=()=>openFulImg(index);

gallery.appendChild(img);

});


function openFulImg(index){

currentIndex=index;

fulImg.src=images[index];

fulImgBox.style.display="flex";

zoom=1;

fulImg.style.transform="scale(1)";

}



function closeImg(){

fulImgBox.style.display="none";

}

/* Boton de siguinet */

function changeImg(direction){

currentIndex+=direction;

if(currentIndex<0){

currentIndex=images.length-1;

}

if(currentIndex>=images.length){

currentIndex=0;

}

fulImg.src=images[currentIndex];

}

/* crea el zoom */

fulImg.addEventListener("wheel",(e)=>{

e.preventDefault();

if(e.deltaY<0){

zoom+=0.1;

}else{

zoom-=0.1;

}

zoom=Math.min(Math.max(zoom,1),3);

fulImg.style.transform=`scale(${zoom})`;

});

/* animacion de balon */
let progress = 0;

const bar = document.querySelector(".yard-progress");
const text = document.getElementById("yard-text");

let interval = setInterval(()=>{

progress++;

bar.style.width = progress + "%";

text.innerText = progress + " YARDAS";

if(progress >= 100){

clearInterval(interval);

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},800);

}

},40);

