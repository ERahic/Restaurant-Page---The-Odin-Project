import cevapi from "./assets/bosnian-cevapi.jpg";
import burek from "./assets/Bosnian-Burek.jpg";
import sataras from "./assets/Sataras.jpg";
import grah from "./assets/grah.png";
import klepe from "./assets/Klepe.jpg";
import begovaCorba from "./assets/Begova-Corba.jpg";
import bosanskiLonac from "./assets/Bosanski-Lonac.jpg";
import baklava from "./assets/Baklava.jpg";
import tulumba from "./assets/Tulumba.jpg";
import cupavci from "./assets/Cupavci.jpg";
import kifli from "./assets/Kifli.png";
import tufahija from "./assets/Bosnian-Tufahija.png";
import rakija from "./assets/Rakija.png";
import hercegovackoVino from "./assets/Herzegovian-Wine.png";
import sarajevskoPivo from "./assets/Sarajevsko-Pivo.png";
import sirupOdZove from "./assets/Elderflower-Syrup.png";
import bosanskaKahva from "./assets/Bosnian-Coffee.png";

//display function
export const menu = function () {
  //create card
  const menuCard = document.createElement("div");
  menuCard.id = "menu-card";

  //DISHES
  const dishes = document.createElement("div");
  dishes.id = "dishes";
  dishes.innerHTML = "Dishes";

  //dishes menu container
  const dishesMenuContainer = document.createElement("div");
  dishesMenuContainer.id = "menu-container";

  //price-picture container
  const pricePictureContainer = document.createElement("div");
  pricePictureContainer.id = "menu-price-container";

  //CEVAPI
  const cevapiItem = document.createElement("div");
  cevapiItem.id = "menu-item";
  cevapiItem.innerHTML = "Cevapi:";
  //description
  const cevapiDescription = document.createElement("div");
  cevapiDescription.id = "menu-description";
  cevapiDescription.innerHTML =
    "Traditional Bosnian sausage using minced meat, served with lepina (flatbread), chopped onions, and sour cream.";
  //price pic container
  const cevapiPricePicContainer = document.createElement("div");
  cevapiPricePicContainer.id = "menu-price-container";
  //price
  const cevapiPrice = document.createElement("div");
  cevapiPrice.id = "menu-price";
  cevapiPrice.innerHTML = "Price: $15.00";
  //img
  const cevapiPicture = document.createElement("img");
  cevapiPicture.id = "menu-picture";
  cevapiPicture.src = cevapi;
  cevapiPicture.alt = "Bosnian Cevapi";
  //photo credit
  const cevapiPhotoCredit = document.createElement("div");
  cevapiPhotoCredit.id = "picture-credit";
  cevapiPhotoCredit.innerHTML = "Photo Credit: Crnopile.com";

  //BUREK
  const burekItem = document.createElement("div");
  burekItem.id = "menu-item";
  burekItem.innerHTML = "Burek:";
  //description
  const burekDescription = document.createElement("div");
  burekDescription.id = "menu-description";
  burekDescription.innerHTML =
    "Originating from the Ottoman Empire, this widely beloved dish is a stuffed pie containing meats such as beef or lamb, cheese, spinach, and potatoes, rolled in a spiral and sliced into portions for consumption.";
  //price pic container
  const burekPricePicContainer = document.createElement("div");
  burekPricePicContainer.id = "menu-price-container";
  //price
  const burekPrice = document.createElement("div");
  burekPrice.id = "menu-price";
  burekPrice.innerHTML = "Price: $12.50";
  //img
  const burekPicture = document.createElement("img");
  burekPicture.id = "menu-picture";
  burekPicture.src = burek;
  burekPicture.alt = "Burek";
  //photo credit
  const burekPhotoCredit = document.createElement("div");
  burekPhotoCredit.id = "picture-credit";
  burekPhotoCredit.innerHTML = "Photo Credit: Ezyvibes.com";

  //SATARAS
  const satarasItem = document.createElement("div");
  satarasItem.id = "menu-item";
  satarasItem.innerHTML = "Sataraš:";
  //description
  const satarasDescription = document.createElement("div");
  satarasDescription.id = "menu-description";
  satarasDescription.innerHTML =
    "A traditional stew consisting of tomatoes, onions, and peppers. This Balkan stew goes well with some lepina!";
  //price pic container
  const satarasPricePicContainer = document.createElement("div");
  satarasPricePicContainer.id = "menu-price-container";
  //price
  const satarasPrice = document.createElement("div");
  satarasPrice.id = "menu-price";
  satarasPrice.innerHTML = "Price: $8.25";
  //img
  const satarasPicture = document.createElement("img");
  satarasPicture.id = "menu-picture";
  satarasPicture.src = sataras;
  satarasPicture.alt = "Sataraš";
  //photo credit
  const satarasPhotoCredit = document.createElement("div");
  satarasPhotoCredit.id = "picture-credit";
  satarasPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //GRAH
  const grahItem = document.createElement("div");
  grahItem.id = "menu-item";
  grahItem.innerHTML = "Grah:";
  //description
  const grahDescription = document.createElement("div");
  grahDescription.id = "menu-description";
  grahDescription.innerHTML =
    "Referred to as the Balkan cassoulet, this stew is prepared with Peruvian beans, onions, garlic, peppers, slow-cooked meat, and plenty of vegetables such as carrots, parsnips and potatoes.";
  //price pic container
  const grahPricePicContainer = document.createElement("div");
  grahPricePicContainer.id = "menu-price-container";
  //price
  const grahPrice = document.createElement("div");
  grahPrice.id = "menu-price";
  grahPrice.innerHTML = "Price: $12.50";
  //img
  const grahPicture = document.createElement("img");
  grahPicture.id = "menu-picture";
  grahPicture.src = grah;
  grahPicture.alt = "Grah";
  //photo credit
  const grahPhotoCredit = document.createElement("div");
  grahPhotoCredit.id = "picture-credit";
  grahPhotoCredit.innerHTML = "Photo Credit: Biljana Vukelic (pinterest.com)";

  //KLEPE
  const klepeItem = document.createElement("div");
  klepeItem.id = "menu-item";
  klepeItem.innerHTML = "Klepe:";
  //description
  const klepeDescription = document.createElement("div");
  klepeDescription.id = "menu-description";
  klepeDescription.innerHTML =
    "Famous Bosnian dumplings are prepared using soft dough and can be stuffed with cheese, beef or lamb and are widely known as Bosnian ravioli or kulaci. Best served with garlic sauce or yogurt!";
  //price pic container
  const klepePricePicContainer = document.createElement("div");
  klepePricePicContainer.id = "menu-price-container";
  //price
  const klepePrice = document.createElement("div");
  klepePrice.id = "menu-price";
  klepePrice.innerHTML = "Price: $7.25";
  //img
  const klepePicture = document.createElement("img");
  klepePicture.id = "menu-picture";
  klepePicture.src = klepe;
  klepePicture.alt = "Klepe";
  //photo credit
  const klepePhotoCredit = document.createElement("div");
  klepePhotoCredit.id = "picture-credit";
  klepePhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //BEGOVA CORBA
  const begovaCorbaItem = document.createElement("div");
  begovaCorbaItem.id = "menu-item";
  begovaCorbaItem.innerHTML = "Begova Corba:";
  //decription
  const begovaCorbaDescription = document.createElement("div");
  begovaCorbaDescription.id = "menu-description";
  begovaCorbaDescription.innerHTML =
    "Also known as Bey's soup, this famous delicacy in Bosnia is a stew that is made with chicken and okra. This thick and creamy stew can include many fresh vegetables and herbs, served in a clay pot and enjoyed with some sour cream!";
  //price pic container
  const begovaCorbaPricePicContainer = document.createElement("div");
  begovaCorbaPricePicContainer.id = "menu-price-container";
  //price
  const begovaCorbaPrice = document.createElement("div");
  begovaCorbaPrice.id = "menu-price";
  begovaCorbaPrice.innerHTML = "Price: $7.25";
  //img
  const begovaCorbaPicture = document.createElement("img");
  begovaCorbaPicture.id = "menu-picture";
  begovaCorbaPicture.src = begovaCorba;
  begovaCorbaPicture.alt = "Begova Corba";
  //photo credit
  const begovaCorbaPhotoCredit = document.createElement("div");
  begovaCorbaPhotoCredit.id = "picture-credit";
  begovaCorbaPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //BOSANSKI LONAC
  const bosanskiLonacItem = document.createElement("div");
  bosanskiLonacItem.id = "menu-item";
  bosanskiLonacItem.innerHTML = "Bosanski Lonac:";
  //description
  const bosanskiLonacDescription = document.createElement("div");
  bosanskiLonacDescription.id = "menu-description";
  bosanskiLonacDescription.innerHTML =
    "Also known as Bosnian pot, this stew is slow-cooked and prepared using meat and a variety of vegetables to add some flavour. This dish is believed to date back to medieval Bosnia, and it is said that miners would fill the ingredients in a deep clay pot and cook on a low flame for some time!";
  //price pic container
  const bosanskiLonacPricePicContainer = document.createElement("div");
  bosanskiLonacPricePicContainer.id = "menu-price-container";
  //price
  const bosanskiLonacPrice = document.createElement("div");
  bosanskiLonacPrice.id = "menu-price";
  bosanskiLonacPrice.innerHTML = "Price: $12.50";
  //img
  const bosanskiLonacPicture = document.createElement("img");
  bosanskiLonacPicture.id = "menu-picture";
  bosanskiLonacPicture.src = bosanskiLonac;
  bosanskiLonacPicture.alt = "Bosanski Lonac";
  //photo credit
  const bosanskiLonacPhotoCredit = document.createElement("div");
  bosanskiLonacPhotoCredit.id = "picture-credit";
  bosanskiLonacPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //DESSERTS
  const desserts = document.createElement("div");
  desserts.id = "desserts";
  desserts.innerHTML = "Desserts";

  //desserts menu container
  const dessertsMenuContainer = document.createElement("div");
  dessertsMenuContainer.id = "menu-container";

  //BAKLAVA
  const baklavaItem = document.createElement("div");
  baklavaItem.id = "menu-item";
  baklavaItem.innerHTML = "Baklava:";
  //description
  const baklavaDescription = document.createElement("div");
  baklavaDescription.id = "menu-description";
  baklavaDescription.innerHTML =
    "Although this dessert may not have originated in Bosnia, it is still popular throughout the country. This well-known desert was introduced by the Ottomans when they had control over Bosnia. This filo pastry, filled with chopped nuts and sugared using syrup or honey, is very popular in places such as Turkey, Iran, the Arab nations, the South Caucasus, and Central Asia!";
  //price pic container
  const baklavaPricePicContainer = document.createElement("div");
  baklavaPricePicContainer.id = "menu-price-container";
  //price
  const baklavaPrice = document.createElement("div");
  baklavaPrice.id = "menu-price";
  baklavaPrice.innerHTML = "Price: $4.50";
  //img
  const baklavaPicture = document.createElement("img");
  baklavaPicture.id = "menu-picture";
  baklavaPicture.src = baklava;
  baklavaPicture.alt = "Baklava";
  //photo credit
  const baklavaPhotoCredit = document.createElement("div");
  baklavaPhotoCredit.id = "picture-credit";
  baklavaPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //TULUMBA/POMBA
  const tulumbaItem = document.createElement("div");
  tulumbaItem.id = "menu-item";
  tulumbaItem.innerHTML = "Tulumba/Pomba:";
  //description
  const tulumbaDescription = document.createElement("div");
  tulumbaDescription.id = "menu-description";
  tulumbaDescription.innerHTML =
    "Also known as Pomba, Bamiyeh or Balah ash-Shām, this is a deep-fried dessert that is prepared using a dough lump, shaped as a small ovoid. It is deep-fried to give a golden colour, and sugar-sweet syrup is added while it's hot to add the final touch.";
  //price pic container
  const tulumbaPricePictureContainer = document.createElement("div");
  tulumbaPricePictureContainer.id = "menu-price-container";
  //price
  const tulumbaPrice = document.createElement("div");
  tulumbaPrice.id = "menu-price";
  tulumbaPrice.innerHTML = "Price: $2.50";
  //img
  const tulumbaPicture = document.createElement("img");
  tulumbaPicture.id = "menu-picture";
  tulumbaPicture.src = tulumba;
  tulumbaPicture.alt = "Tulumba/Pomba";
  //photo credit
  const tulumbaPhotoCredit = document.createElement("div");
  tulumbaPhotoCredit.id = "picture-credit";
  tulumbaPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //ČUPAVCI
  const cupavciItem = document.createElement("div");
  cupavciItem.id = "menu-item";
  cupavciItem.innerHTML = "Čupavci:";
  //description
  const cupavciDescription = document.createElement("div");
  cupavciDescription.id = "menu-description";
  cupavciDescription.innerHTML =
    "Small cube-shaped cakes made of sponge cake, which are dipped in chocolate and sprinkled with desiccated coconut. Very popular throughout the Balkan region and typically made for holidays such as Christmas, for birthdays, weddings and baptisms.";
  //price pic container
  const cupavciPricePictureContainer = document.createElement("div");
  cupavciPricePictureContainer.id = "menu-price-container";
  //price
  const cupavciPrice = document.createElement("div");
  cupavciPrice.id = "menu-price";
  cupavciPricePictureContainer.innerHTML = "Price: $3.75";
  //img
  const cupvaciPicture = document.createElement("img");
  cupvaciPicture.id = "menu-picture";
  cupvaciPicture.src = cupavci;
  cupvaciPicture.alt = "Čupavci";
  //photo credit
  const cupavciPhotoCredit = document.createElement("div");
  cupavciPhotoCredit.id = "picture-credit";
  cupavciPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //KIFLI
  const kifliItem = document.createElement("div");
  kifliItem.id = "menu-item";
  kifliItem.innerHTML = "Kifli:";
  //description
  const kifliDescription = document.createElement("div");
  kifliDescription.id = "menu-description";
  kifliDescription.innerHTML =
    "A sweet, crescent-shaped snack that is widely popular in Eastern Europe. Best served for breakfast, a snack, or as a side with meals!";
  //price pic container
  const kifliPricePictureContainer = document.createElement("div");
  kifliPricePictureContainer.id = "menu-price-container";
  //price
  const kifliPrice = document.createElement("div");
  kifliPrice.id = "menu-price";
  kifliPrice.innerHTML = "Price: $4.25";
  //img
  const kifliPicture = document.createElement("img");
  kifliPicture.id = "menu-picture";
  kifliPicture.src = kifli;
  kifliPicture.alt = "Kifli";
  //photo credit
  const kifliPhotoCredit = document.createElement("div");
  kifliPhotoCredit.id = "picture-credit";
  kifliPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //TUFAHIJA
  const tufahijaItem = document.createElement("div");
  tufahijaItem.id = "menu-item";
  tufahijaItem.innerHTML = "Tufahija:";
  //description
  const tufahijaDescription = document.createElement("div");
  tufahijaDescription.id = "menu-description";
  tufahijaDescription.innerHTML =
    "Traditional dessert made from pached apples and stuffed with walnuts and sugar before adding whipped cream on top. Best enjoyed during festive holidays and special occasions!";
  //price pic container
  const tufahijaPricePictureContainer = document.createElement("div");
  tufahijaPricePictureContainer.id = "menu-price-container";
  //price
  const tufahijaPrice = document.createElement("div");
  tufahijaPrice.id = "menu-price";
  tufahijaPrice.innerHTML = "Price: $3.75";
  //img
  const tufahijaPicture = document.createElement("img");
  tufahijaPicture.id = "menu-picture";
  tufahijaPicture.src = tufahija;
  tufahijaPicture.alt = "Tufahija";
  //photo credit
  const tufahijaPhotoCredit = document.createElement("div");
  tufahijaPhotoCredit.id = "picture-credit";
  tufahijaPhotoCredit.innerHTML = "Photo Credit: travelfoodatlas.com";

  //BEVERAGES
  const beverages = document.createElement("div");
  beverages.id = "beverages";
  beverages.innerHTML = "Beverages";

  //beverages menu container
  const beveragesMenuContainer = document.createElement("div");
  beveragesMenuContainer.id = "menu-container";

  //RAKIJA
  const rakijaItem = document.createElement("div");
  rakijaItem.id = "menu-item";
  rakijaItem.innerHTML = "Rajika:";
  //description
  const rakijaDescription = document.createElement("div");
  rakijaDescription.id = "menu-description";
  rakijaDescription.innerHTML =
    "A fruit-based spirit that is popular in Bosnia and the rest of the Balkans. There are a variety of ways to make this heavy drink, such as plums, grapes, and apples. Be wary, as this drink has high alcohol content, around 40%-50%!";
  //price pic container
  const rakijaPricePictureContainer = document.createElement("div");
  rakijaPricePictureContainer.id = "menu-price-container";
  //price
  const rakijaPrice = document.createElement("div");
  rakijaPrice.id = "menu-price";
  rakijaPrice.innerHTML = "Price: $12.50";
  //img
  const rakijaPicture = document.createElement("img");
  rakijaPicture.id = "menu-picture";
  rakijaPicture.src = rakija;
  rakijaPicture.alt = "Rakija";
  //photo credit
  const rakijaPhotoCredit = document.createElement("div");
  rakijaPhotoCredit.id = "picture-credit";
  rakijaPhotoCredit.innerHTML = "Photo Credit: Zeljka Stanic (chefspencil.com)";

  //HERCEGOVACKO VINO
  const hercegovackoVinoItem = document.createElement("div");
  hercegovackoVinoItem.id = "menu-item";
  hercegovackoVinoItem.innerHTML = "Hercegovačko Vino:";
  //description
  const hercegovackoVinoDescription = document.createElement("div");
  hercegovackoVinoDescription.id = "menu-description";
  hercegovackoVinoDescription.innerHTML =
    "Have a taste of some of the finest wines produced in the Herzegovina region. With a Mediterranean climate, it's no wonder that wines produced there, such as Vulkoje žilavka and Keža Blatina, are of high quality. These wines are a good contender for more famous wine brands found elsewhere!";
  //price pic container
  const hercegovackoVinoPricePictureContainer = document.createElement("div");
  hercegovackoVinoPricePictureContainer.id = "menu-price-container";
  //price
  const hercegovackoVinoPrice = document.createElement("div");
  hercegovackoVinoPrice.id = "menu-price";
  hercegovackoVinoPrice.innerHTML = "Price: $14.50";
  //img
  const hercegovackoVinoPicture = document.createElement("img");
  hercegovackoVinoPicture.id = "menu-picture";
  hercegovackoVinoPicture.src = hercegovackoVino;
  hercegovackoVinoPicture.alt = "Hercegovačko Vino";
  //photo credit
  const hercegovackoVinoPhotoCredit = document.createElement("div");
  hercegovackoVinoPhotoCredit.id = "picture-credit";
  hercegovackoVinoPhotoCredit.innerHTML =
    "Photo Credit: Zeljka Stanic (chefspencil.com)";

  //SARAJEVSKO PIVO
  const sarajevskoPivoItem = document.createElement("div");
  sarajevskoPivoItem.id = "menu-item";
  sarajevskoPivoItem.innerHTML = "Sarajevsko Pivo:";
  //description
  const sarajevskoPivoDescription = document.createElement("div");
  sarajevskoPivoDescription.id = "menu-description";
  sarajevskoPivoDescription.innerHTML =
    "The most well-known brand, which has both cultural and historical significance in the country. Founded in 1864, this brewery has produced a European Pale Lager that is brewed using water from its own deep spring, barley malt, hops and yeast. It has flourished under Austro-Hungarian rule and withstood the devastation of both World Wars. During the Siege of Sarajevo in the 1990s, this brewery was able to provide the citizens with water and continued to produce beer, demonstrating that Sarajevo was able to endure and be resilient from the tragedies of war.";
  //price pic container
  const sarajevskoPivoPricePictureContainer = document.createElement("div");
  sarajevskoPivoPricePictureContainer.id = "menu-price-container";
  //price
  const sarajevskoPivoPrice = document.createElement("div");
  sarajevskoPivoPrice.id = "menu-price";
  sarajevskoPivoPrice.innerHTML = "Price: $3.50";
  //img
  const sarajevskoPivoPicture = document.createElement("img");
  sarajevskoPivoPicture.id = "menu-picture";
  sarajevskoPivoPicture.src = sarajevskoPivo;
  sarajevskoPivoPicture.alt = "Sarajevsko Pivo";
  //photo credit
  const sarajevskoPivoPhotoCredit = document.createElement("div");
  sarajevskoPivoPhotoCredit.id = "picture-credit";
  sarajevskoPivoPhotoCredit.innerHTML = "Photo Credit: Rotsee (wikimedia.org)";

  //SIRUP OD ZOVE
  const sirupOdZoveItem = document.createElement("div");
  sirupOdZoveItem.id = "menu-item";
  sirupOdZoveItem.innerHTML = "Sirup od Zove:";
  //description
  const sirupOdZoveDescription = document.createElement("div");
  sirupOdZoveDescription.id = "menu-description";
  sirupOdZoveDescription.innerHTML =
    "This homemade, non-alcoholic beverage is very popular in late spring and early summer when elder plants produce their flowers. The elderflowers are gathered and soaked in a mixture of water, sugar, and citric acid, with the syrup stored in glass bottles and diluted with water before consumption. Very sweet, refreshing, and has a unique taste!";
  //price pic container
  const sirupOdZovePricePictureContainer = document.createElement("div");
  sirupOdZovePricePictureContainer.id = "menu-price-container";
  //price
  const sirupOdZovePrice = document.createElement("div");
  sirupOdZovePrice.id = "menu-price";
  sirupOdZovePrice.innerHTML = "Price: $10.50";
  //img
  const sirupOdZovePicture = document.createElement("img");
  sirupOdZovePicture.id = "menu-picture";
  sirupOdZovePicture.src = sirupOdZove;
  sirupOdZovePicture.alt = "Sirup od Zove";
  //photo credit
  const sirupOdZovePhotoCredit = document.createElement("div");
  sirupOdZovePhotoCredit.id = "picture-credit";
  sirupOdZovePhotoCredit.innerHTML =
    "Photo Credit: Zeljka Stanic (chefspencil.com)";

  //BOSANSKA KAHVA
  const bosanskaKahvaItem = document.createElement("div");
  bosanskaKahvaItem.id = "menu-item";
  bosanskaKahvaItem.innerHTML = "Bosanska Kahva:";
  //description
  const bosanskaKahvaDescription = document.createElement("div");
  bosanskaKahvaDescription.id = "menu-description";
  bosanskaKahvaDescription.innerHTML =
    "This Turkish style of coffee, introduced by the Ottomans during their control of Bosnia back in the 1400s, is one of the most popular consumptions in the country. Traditionally made in a džezva, a copper pot with a long handle. The process is to grind coffee and boil water over an open fire or stove. What makes Turkish coffee differ from Bosnian coffee is that the former adds sugar to the water and coffee in the pot, whereas the latter adds sugar to the brewed coffee!";
  //price pic container
  const bosanskaKahvaPricePictureContainer = document.createElement("div");
  bosanskaKahvaPricePictureContainer.id = "menu-price-container";
  //price
  const bosanskaKahvaPrice = document.createElement("div");
  bosanskaKahvaPrice.id = "menu-price";
  bosanskaKahvaPrice.innerHTML = "Price: $3.00";
  //img
  const bosanskaKahvaPicture = document.createElement("img");
  bosanskaKahvaPicture.id = "menu-picture";
  bosanskaKahvaPicture.src = bosanskaKahva;
  bosanskaKahvaPicture.alt = "Bosanska Kahva";
  //photo credit
  const bosanskaKahvaPhotoCredit = document.createElement("div");
  bosanskaKahvaPhotoCredit.id = "picture-credit";
  bosanskaKahvaPhotoCredit.innerHTML =
    "Photo Credit: Kate MacDonnell (conercoffeestore.com)";

  //append to content div
  const content = document.querySelector("#content");
  content.appendChild(menuCard);
  menuCard.appendChild(dishes);
  menuCard.appendChild(dishesMenuContainer);
  //append cevapi
  dishesMenuContainer.appendChild(cevapiItem);
  cevapiItem.appendChild(cevapiDescription);
  cevapiItem.appendChild(cevapiPricePicContainer);
  cevapiPricePicContainer.appendChild(cevapiPrice);
  cevapiPricePicContainer.appendChild(cevapiPicture);
  cevapiPricePicContainer.appendChild(cevapiPhotoCredit);
  //append burek
  dishesMenuContainer.appendChild(burekItem);
  burekItem.appendChild(burekDescription);
  burekItem.appendChild(burekPricePicContainer);
  burekPricePicContainer.appendChild(burekPrice);
  burekPricePicContainer.appendChild(burekPicture);
  burekPricePicContainer.appendChild(burekPhotoCredit);
  //append sataras
  dishesMenuContainer.appendChild(satarasItem);
  satarasItem.appendChild(satarasDescription);
  satarasItem.appendChild(satarasPricePicContainer);
  satarasPricePicContainer.appendChild(satarasPrice);
  satarasPricePicContainer.appendChild(satarasPicture);
  satarasPricePicContainer.appendChild(satarasPhotoCredit);
  //append grah
  dishesMenuContainer.appendChild(grahItem);
  grahItem.appendChild(grahDescription);
  grahItem.appendChild(grahPricePicContainer);
  grahPricePicContainer.appendChild(grahPrice);
  grahPricePicContainer.appendChild(grahPicture);
  grahPricePicContainer.appendChild(grahPhotoCredit);
  //append klepe
  dishesMenuContainer.appendChild(klepeItem);
  klepeItem.appendChild(klepeDescription);
  klepeItem.appendChild(klepePricePicContainer);
  klepePricePicContainer.appendChild(klepePrice);
  klepePricePicContainer.appendChild(klepePicture);
  klepePricePicContainer.appendChild(klepePhotoCredit);
  //append begova corba
  dishesMenuContainer.appendChild(begovaCorbaItem);
  begovaCorbaItem.appendChild(begovaCorbaDescription);
  begovaCorbaItem.appendChild(begovaCorbaPricePicContainer);
  begovaCorbaPricePicContainer.appendChild(begovaCorbaPrice);
  begovaCorbaPricePicContainer.appendChild(begovaCorbaPicture);
  begovaCorbaPricePicContainer.appendChild(begovaCorbaPhotoCredit);
  //append bosanski lonac
  dishesMenuContainer.appendChild(bosanskiLonacItem);
  bosanskiLonacItem.appendChild(bosanskiLonacDescription);
  bosanskiLonacItem.appendChild(bosanskiLonacPricePicContainer);
  bosanskiLonacPricePicContainer.appendChild(bosanskiLonacPrice);
  bosanskiLonacPricePicContainer.appendChild(bosanskiLonacPicture);
  bosanskiLonacPricePicContainer.appendChild(bosanskiLonacPhotoCredit);

  //append desserts
  menuCard.appendChild(desserts);
  menuCard.appendChild(dessertsMenuContainer);
  //append baklava
  dessertsMenuContainer.appendChild(baklavaItem);
  baklavaItem.appendChild(baklavaDescription);
  baklavaItem.appendChild(baklavaPricePicContainer);
  baklavaPricePicContainer.appendChild(baklavaPrice);
  baklavaPricePicContainer.appendChild(baklavaPicture);
  baklavaPricePicContainer.appendChild(baklavaPhotoCredit);
  //append tulumba
  dessertsMenuContainer.appendChild(tulumbaItem);
  tulumbaItem.appendChild(tulumbaDescription);
  tulumbaItem.appendChild(tulumbaPricePictureContainer);
  tulumbaPricePictureContainer.appendChild(tulumbaPrice);
  tulumbaPricePictureContainer.appendChild(tulumbaPicture);
  tulumbaPricePictureContainer.appendChild(tulumbaPhotoCredit);
  //append Čupavci
  dessertsMenuContainer.appendChild(cupavciItem);
  cupavciItem.appendChild(cupavciDescription);
  cupavciItem.appendChild(cupavciPricePictureContainer);
  cupavciPricePictureContainer.appendChild(cupavciPrice);
  cupavciPricePictureContainer.appendChild(cupvaciPicture);
  cupavciPricePictureContainer.appendChild(cupavciPhotoCredit);
  //append kifli
  dessertsMenuContainer.appendChild(kifliItem);
  kifliItem.appendChild(kifliDescription);
  kifliItem.appendChild(kifliPricePictureContainer);
  kifliPricePictureContainer.appendChild(kifliPrice);
  kifliPricePictureContainer.appendChild(kifliPicture);
  kifliPricePictureContainer.appendChild(kifliPhotoCredit);
  //append tufahija
  dessertsMenuContainer.appendChild(tufahijaItem);
  tufahijaItem.appendChild(tufahijaDescription);
  tufahijaItem.appendChild(tufahijaPricePictureContainer);
  tufahijaPricePictureContainer.appendChild(tufahijaPrice);
  tufahijaPricePictureContainer.appendChild(tufahijaPicture);
  tufahijaPricePictureContainer.appendChild(tufahijaPhotoCredit);

  //append beverages
  menuCard.appendChild(beverages);
  menuCard.appendChild(beveragesMenuContainer);
  //append rakija
  beveragesMenuContainer.appendChild(rakijaItem);
  rakijaItem.appendChild(rakijaDescription);
  rakijaItem.appendChild(rakijaPricePictureContainer);
  rakijaPricePictureContainer.appendChild(rakijaPrice);
  rakijaPricePictureContainer.appendChild(rakijaPicture);
  rakijaPricePictureContainer.appendChild(rakijaPhotoCredit);
  //append Hercegovačko Vino
  beveragesMenuContainer.appendChild(hercegovackoVinoItem);
  hercegovackoVinoItem.appendChild(hercegovackoVinoDescription);
  hercegovackoVinoItem.appendChild(hercegovackoVinoPricePictureContainer);
  hercegovackoVinoPricePictureContainer.appendChild(hercegovackoVinoPrice);
  hercegovackoVinoPricePictureContainer.appendChild(hercegovackoVinoPicture);
  hercegovackoVinoPricePictureContainer.appendChild(
    hercegovackoVinoPhotoCredit
  );
  //append sarajevsko pivo
  beveragesMenuContainer.appendChild(sarajevskoPivoItem);
  sarajevskoPivoItem.appendChild(sarajevskoPivoDescription);
  sarajevskoPivoItem.appendChild(sarajevskoPivoPricePictureContainer);
  sarajevskoPivoPricePictureContainer.appendChild(sarajevskoPivoPrice);
  sarajevskoPivoPricePictureContainer.appendChild(sarajevskoPivoPicture);
  sarajevskoPivoPricePictureContainer.appendChild(sarajevskoPivoPhotoCredit);
  //append Sirup od Zove
  beveragesMenuContainer.appendChild(sirupOdZoveItem);
  sirupOdZoveItem.appendChild(sirupOdZoveDescription);
  sirupOdZoveItem.appendChild(sirupOdZovePricePictureContainer);
  sirupOdZovePricePictureContainer.appendChild(sirupOdZovePrice);
  sirupOdZovePricePictureContainer.appendChild(sirupOdZovePicture);
  sirupOdZovePricePictureContainer.appendChild(sirupOdZovePhotoCredit);
  //append Bosanska Kahva
  beveragesMenuContainer.appendChild(bosanskaKahvaItem);
  bosanskaKahvaItem.appendChild(bosanskaKahvaDescription);
  bosanskaKahvaItem.appendChild(bosanskaKahvaPricePictureContainer);
  bosanskaKahvaPricePictureContainer.appendChild(bosanskaKahvaPrice);
  bosanskaKahvaPricePictureContainer.appendChild(bosanskaKahvaPicture);
  bosanskaKahvaPricePictureContainer.appendChild(bosanskaKahvaPhotoCredit);
};
