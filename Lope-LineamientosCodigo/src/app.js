import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  document.getElementById("generador").innerHTML= dominioAleatorio();
};


const dominioAleatorio = () => {
  const pronoun = ['the', 'our'];
  const adj = ['great', 'big'];
  const noun = ['jogger', 'racoon'];
  const extensiones = ['com', 'net', 'us', 'io', 'etc'];

  const rand = arr => arr[Math.floor(Math.random() * arr.length)];
  return `www.${rand(pronoun)}${rand(adj)}${rand(noun)}.${rand(extensiones)}`;
};