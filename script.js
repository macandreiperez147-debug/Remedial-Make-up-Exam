// HERO

function showMessage() {

  alert("Welcome to McFitness!\nStart your fitness journey today!");

}

// ABOUT

function joinNow() {

  alert("Thank you for joining McFitness!");

}

// SERVICES

function serviceAlert(serviceName) {

  alert("You selected: " + serviceName);

}

// CONTACT FORM

function sendMessage() {

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const output = document.getElementById("contactMessage");

  if (name === "" || email === "" || message === "") {

    output.style.color = "red";
    output.textContent = "Please fill in all fields.";

    return;
  }

  output.style.color = "lightgreen";
  output.textContent = "Message sent successfully!";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";

}