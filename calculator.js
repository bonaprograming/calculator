const display=document.getElementById('display')

function appendToDisplay(input){
    display.value+=input;
}

function clearDisplay(){
    display.value=""
}

function calculator(){
    try{
        display.value=eval(display.value)
    }
    catch{
        display.value="Error";
    }
}

let message = "Hello, Enjoy using it.";
let index = 0;

function typeText() {
  if (index < message.length) {
    document.getElementById("text").textContent += message[index];
    index++;
  } else { 
    // reset when finished                                                                                                                                                                                                                                                                                                                                       
    index = 0;
    document.getElementById("text").textContent = "";
  }
  setTimeout(typeText, 1000); // repeat forever
}

typeText();