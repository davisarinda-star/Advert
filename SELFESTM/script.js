const orderForm = document.querySelector("form");

if (orderForm) {
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(orderForm);
    const contact = String(formData.get("contact")).trim();
    const contactPattern = /^(?:07\d{8}|\+256\d{9})$/;

    if (!contactPattern.test(contact)) {
      alert("Enter 10 digits starting with 07, or +256 followed by 9 digits.");
      return;
    }

    const message = `New car order;
      Name: ${formData.get("name")}
      Email: ${formData.get("email")}
      Location: ${formData.get("location")}
      Contact: ${contact}
      Car: ${formData.get("car")}`;

    const whatsappNumber = "256790447376"; // 0790447376

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
  });
}