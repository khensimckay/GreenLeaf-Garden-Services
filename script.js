const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const bookingForm = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");
const confirmationText = document.getElementById("confirmationText");
const newBooking = document.getElementById("newBooking");

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".service-book").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("service").value = button.dataset.service;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    document.getElementById("fullName").focus({ preventScroll: true });
  });
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const data = new FormData(bookingForm);
  const firstName = String(data.get("fullName")).trim().split(/\s+/)[0];
  const date = new Date(String(data.get("date") + "T00:00:00"));
  const formattedDate = date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  confirmationText.textContent = `Thank you, ${firstName}. Your ${data.get("service")} request for ${formattedDate} has been recorded in this demo. Our sample website does not send the information to a server.`;
  bookingForm.hidden = true;
  confirmation.hidden = false;
  confirmation.scrollIntoView({ behavior: "smooth", block: "center" });
});

newBooking.addEventListener("click", () => {
  bookingForm.reset();
  bookingForm.hidden = false;
  confirmation.hidden = true;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});
