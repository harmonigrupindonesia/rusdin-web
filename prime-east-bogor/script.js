// script.js

// FAQ
const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
  question.addEventListener("click", () => {

    const answer = question.nextElementSibling;

    if(answer.style.display === "block"){
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }

  });
});

// Reveal Animation
function reveal() {

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(item => {

    const windowHeight = window.innerHeight;
    const elementTop = item.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){
      item.classList.add("active");
    }

  });

}

window.addEventListener("scroll", reveal);
reveal();