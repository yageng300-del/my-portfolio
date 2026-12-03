
// Get HTML elements
const cards = document.querySelectorAll(".portfolio-card");
const modal = document.getElementById("commentModal");
const closeBtn = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalComments = document.getElementById("modalComments");


// Project comments data
const projectData = {

  raijin: {
    title: "Raijin",
    meta: "01 / Data Modelling",
    comments: `
      <p>
        Ya Geng asks the right question before opening a tool. The dashboards she delivered were clear enough for the whole team to use without a walkthrough.
      </p>
      
    `
  },

  grant: {
    title: "Grant",
    meta: "02 / Web Design",
    comments: `
      <p>
        Ya Geng produces careful, well-documented work. Her next step is to be more confident in presenting her conclusions — the analysis is there, and she can afford to speak to it more directly.
      </p>
     
    `
  },

  mehdi: {
    title: "Mehdi",
    meta: "03 / Emerging Information System",
    comments: `
      <p>
        In Emerging Technology Systems, Ya connected new technologies to real organisational problems rather than treating them as abstract concepts. Her work showed a clear understanding of how emerging systems can support business processes.
      </p>
     
    `
  }

};


// Open modal when clicking a card
cards.forEach(card => {

  card.addEventListener("click", function(event) {

    event.preventDefault();

    const project = this.dataset.project;
    const data = projectData[project];

    if (!data) return;

    modalTitle.textContent = data.title;
    modalMeta.textContent = data.meta;
    modalComments.innerHTML = data.comments;

    modal.classList.add("active");

  });

});


// Close modal with button
closeBtn.addEventListener("click", function() {
  modal.classList.remove("active");
});


// Close modal when clicking outside
modal.addEventListener("click", function(event) {

  if (event.target === modal) {
    modal.classList.remove("active");
  }

});


// Close modal with ESC key
document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    modal.classList.remove("active");
  }

});
