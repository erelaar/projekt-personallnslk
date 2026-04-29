const options = [
{
title: "eGift Card",
message: "You selected the eGift Card option."
},
{
title: "Physical Gift Card",
message: "You selected the Physical Gift Card option."
},
{
title: "Reload Gift Card",
message: "You selected Reload Gift Card."
},
{
title: "Check Balance",
message: "Checking your card balance..."
},

];

 const buttonsContainer = document.getElementById("buttonsContainer");
 const messageBox = document.getElementById("messageBox");
 options.forEach(option => {
 const button = document.createElement("button");

 button.classList.add("gift-btn");
 button.textContent = option.title;

 button.addEventListener("click", () => {
 messageBox.style.display = "block";
 messageBox.textContent = option.message;
 });

buttonsContainer.appendChild(button);
 });