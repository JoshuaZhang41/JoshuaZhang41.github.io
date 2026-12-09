const contacts = document.querySelector(".profile-contacts");

if (contacts) {
  const mobile = window.matchMedia("(max-width: 767px)");

  mobile.addEventListener("change", (event) => {
    if (!event.matches) {
      contacts.open = true;
    }
  });
}
