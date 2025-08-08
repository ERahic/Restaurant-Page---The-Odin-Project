import logo from "./assets/Zlatni_Ljiljan.png";

export const about = function () {
  //create divs
  const aboutCard = document.createElement("div");
  aboutCard.id = "about-card";

  const aboutUs = document.createElement("div");
  aboutUs.id = "about-us";
  aboutUs.innerHTML = "About Us";

  const aboutUsDescription = document.createElement("div");
  aboutUsDescription.id = "description";
  aboutUsDescription.innerHTML =
    "We are a proud small business dedicated to providing some of the best food and beverages you can find in the Balkan region. If you have any inquiries about our restaurant, don't hesitate to get in touch with us with the information below!";

  const addressHeader = document.createElement("div");
  addressHeader.id = "address";
  addressHeader.innerHTML = "Address:";
  const address = document.createElement("div");
  address.id = "description";
  address.innerHTML = "Anonimni 12 Sarajevo 72000 Bosnia & Hercegovina";

  const emailHeader = document.createElement("div");
  emailHeader.id = "email";
  emailHeader.innerHTML = "Email:";
  const email = document.createElement("div");
  email.id = "description";
  email.innerHTML = "Zlatni-Goods@njestvarno.bh";

  const phoneHeader = document.createElement("div");
  phoneHeader.id = "phone";
  phoneHeader.innerHTML = "Phone:";
  const phone = document.createElement("div");
  phone.id = "description";
  phone.innerHTML = "0 33 123 456";

  const aboutLogo = document.createElement("img");
  aboutLogo.id = "about-logo";
  aboutLogo.src = logo;
  aboutLogo.alt = "Logo";

  //append to content div
  const content = document.querySelector("#content");
  content.appendChild(aboutCard);
  aboutCard.appendChild(aboutUs);
  aboutCard.appendChild(aboutUsDescription);
  aboutCard.appendChild(addressHeader);
  addressHeader.appendChild(address);
  aboutCard.appendChild(emailHeader);
  emailHeader.appendChild(email);
  aboutCard.appendChild(phoneHeader);
  phoneHeader.appendChild(phone);
  aboutCard.appendChild(aboutLogo);
};
