import "./styles.css";
import { home } from "./home.js";
import { menu } from "./menu.js";
import { about } from "./about.js";

const pageRender = (function () {
  const content = document.querySelector("#content");
  home();
  return { content };
})();

const tabChange = (function () {
  //home
  const homeBtn = document.querySelector("#homeBtn");
  homeBtn.addEventListener("click", function () {
    console.log("Home Button Clicked");
    pageRender.content.innerHTML = "";
    home();
  });

  //menu
  const menuBtn = document.querySelector("#menuBtn");
  menuBtn.addEventListener("click", function () {
    console.log("Menu Button Clicked");
    pageRender.content.innerHTML = "";
    menu();
  });

  //about
  const aboutBtn = document.querySelector("#aboutBtn");
  aboutBtn.addEventListener("click", function () {
    console.log("About Button Clicked");
    pageRender.content.innerHTML = "";
    about();
  });
})();
