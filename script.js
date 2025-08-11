
// Create message Feature //

let displayMessage = document.getElementById ("message");
let generateBtn = document.getElementById ("generateBtn")


if(generateBtn) {
  generateBtn.addEventListener("click", generateMessage);
}

// Function for the Feature //

function generateMessage () {
  let name = document.getElementById ("name").value;
  let location = document.getElementById ("location").value;
  let type = document.getElementById ("type").value;
  let details = document.getElementById ("details").value;

  if (type == "Other (please specify)") {
    type = "with a certain matter";
  }
  
  displayMessage.innerHTML = "Hello, my name is " + name + " writing from " + location + ". I would greatly appreciate your support with " + type + ". Here are some details about my request: " + details + \n + ". Any form of support would greatly help me in my technology journey. Thank you for your time!" + \n + "Warm Regards," + \n + name;
}
