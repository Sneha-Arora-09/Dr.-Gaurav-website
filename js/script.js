
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});


const video = document.querySelector(".appointment-media video");
const playBtn = document.querySelector(".play-btn");

playBtn.addEventListener("click", () => {
  if(video.paused){
    video.play();
    playBtn.innerHTML = "❚❚";  // pause icon
  } else {
    video.pause();
    playBtn.innerHTML = "▶";   // play icon
  }
});

const testimonials = [
  {
    text: "Excellent doctor with great experience. Very polite and professional treatment.",
    name: "Shailesh"
  },
  {
    text: "Nice treatment and very helpful doctor. Highly recommended.",
    name: "Sanoj Kumar"
  },
  {
    text: "Top class treatment and very friendly behavior.",
    name: "Sangeeta Kumari"
  }
];

let index = 0;

const text = document.getElementById("testimonialText");

function updateTestimonial(){
  text.innerHTML = `
    <p class="quote">"${testimonials[index].text}"</p>
    <h4 class="author">${testimonials[index].name}</h4>
    <span class="role">Patient</span>
  `;
}

document.getElementById("next").onclick = () => {
  index = (index + 1) % testimonials.length;
  updateTestimonial();
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
};





document.addEventListener("DOMContentLoaded", function () {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(question => {
    question.addEventListener("click", () => {

      const item = question.parentElement;

      // Close others
      document.querySelectorAll(".faq-item").forEach(i => {
        if(i !== item){
          i.classList.remove("active");
          i.querySelector("span").textContent = "+";
        }
      });

      // Toggle current
      item.classList.toggle("active");

      const icon = question.querySelector("span");
      icon.textContent = item.classList.contains("active") ? "-" : "+";
    });
  });
});

const appointmentForm = document.getElementById("appointmentModal");
const bookBtns = document.querySelectorAll(".book-btn"); // your buttons

bookBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    appointmentForm.classList.toggle("active");

    // smooth scroll to form
    appointmentForm.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ================= WHATSAPP FORM =================

const form = document.getElementById("appointmentForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const inputs = form.querySelectorAll("input, textarea");

  const name = inputs[0].value;
  const email = inputs[1].value;
  const phone = inputs[2].value;
  const date = inputs[3].value;
  const department = inputs[4].value;
  const message = inputs[5].value;

  const whatsappNumber = "917942688395"; // 🔥 your number

  const text = `🩺 *New Appointment Request* %0A
👤 Name: ${name} %0A
📧 Email: ${email} %0A
📱 Phone: ${phone} %0A
📅 Date: ${date} %0A
🏥 Department: ${department} %0A
📝 Message: ${message}`;

  const url = `https://wa.me/${whatsappNumber}?text=${text}`;

  window.open(url, "_blank");

  // Optional UX upgrade
  document.querySelector(".submit-btn").innerText = "Redirecting...";
});