const select=document.getElementById("select");
const apply=document.getElementById("Cok");
const main=document.getElementById("container");

let colourName="";

apply.onclick = function(){
    colourName = select.value;
    main.style.setProperty("--Colour",`${colourName}`);
}

