const form = document.getElementById("contactForm");

function openModal(){
  document.getElementById("successModal").classList.add("show");
}
function closeModal(){
  document.getElementById("successModal").classList.remove("show");
}

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) {
    form.name.setCustomValidity("Please enter your name");
    form.name.reportValidity();
    return;
  }
  if (!email) {
    form.email.setCustomValidity("Please enter your email");
    form.email.reportValidity();
    return;
  }
  if (!emailReg.test(email)) {
    form.email.setCustomValidity("Please enter a valid email address");
    form.email.reportValidity();
    return;
  }
  if (!message) {
    form.message.setCustomValidity("Please enter your message");
    form.message.reportValidity();
    return;
  }
  if (message.length < 10) {
    form.message.setCustomValidity("Message needs at least 10 characters");
    form.message.reportValidity();
    return;
  }

  openModal();
  form.reset();
})

document.querySelector(".close-btn").addEventListener("click", closeModal);
document.getElementById("successModal").addEventListener("click", e=>{
  if(e.target === document.getElementById("successModal")) closeModal();
})
