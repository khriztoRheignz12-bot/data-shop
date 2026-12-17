const WHATSAPP_NUMBER = "233XXXXXXXXX";

const form = document.getElementById("order-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const network = document.getElementById("network").value;
  const bundle = document.getElementById("bundle").value.split("|");
  const phone = document.getElementById("phone").value.trim();
  const note = document.getElementById("order-note");

  if (!/^0\d{9}$/.test(phone)) {
    note.textContent = "Please enter a valid 10-digit number, like 0241234567.";
    note.style.color = "red";
    return;
  }

  note.textContent = "";

  const message =
    "Hello, I want to buy data.\n" +
    "Network: " + network + "\n" +
    "Bundle: " + bundle[0] + "\n" +
    "Price: GH₵ " + bundle[1] + "\n" +
    "Number: " + phone;

  const link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(link, "_blank");
});

const bundleSelect = document.getElementById("bundle");
const preview = document.getElementById("price-preview");

function showPrice() {
  const parts = bundleSelect.value.split("|");
  preview.textContent = "You will pay: GH₵ " + parts[1] + " for " + parts[0];
}

bundleSelect.addEventListener("change", showPrice);
showPrice();