import sebiljFountain from "./assets/sebilj-fountain-sarajevo.jpg";

// Display content for page on load
export const home = function () {
  // create div's
  const card = document.createElement("div");
  card.id = "home-card";

  const welcome = document.createElement("div");
  welcome.id = "welcome";
  welcome.innerHTML = "Welcome!";

  const description = document.createElement("p");
  description.id = "description";
  description.innerHTML = `Are you ready to enjoy fantastic cuisine from the 
              Southeastern nation of Bosnia? Look no further than Zlatni Goods, 
              which offers the finest dishes and sides you can ever have in the Balkan Region! 
              This nation has a rich history, with empires from East and West spreading their 
              influence into one of the world's most well-known cities, Sarajevo. Considered 
              to be "The Jerusalem of Europe", you can enjoy the best food available in the city's 
              most well-known attraction, the Baščaršija (The Old Town). Please
              review the menu by clicking the "Menu" button above and check out
              our dishes, desserts, and beverages. Thank you and enjoy!`;

  const pictureCreditContainer = document.createElement("div");
  pictureCreditContainer.id = "home-picture-container";
  const picture = document.createElement("img");
  picture.id = "sebilj-fountain-sarajevo";
  picture.src = sebiljFountain;
  const pictureCredit = document.createElement("div");
  pictureCredit.id = "picture-credit";
  pictureCredit.innerHTML =
    "Photo Credit: Aida Bidžan-Gekić & Haris Gekić (researchgate.net)";

  // append to content div
  const content = document.querySelector("#content");
  content.appendChild(card);
  card.appendChild(pictureCreditContainer);
  pictureCreditContainer.appendChild(picture);
  pictureCreditContainer.appendChild(pictureCredit);
  card.appendChild(welcome);
  card.appendChild(description);
};
