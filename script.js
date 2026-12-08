// Abre la ficha de cada pieza en una ventana emergente.
const openButtons = document.querySelectorAll(".open-detail");
const dialogs = document.querySelectorAll(".piece-dialog");

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const dialogId = button.dataset.dialog;
    const dialog = document.getElementById(dialogId);
    if (dialog) dialog.showModal();
  });
});

dialogs.forEach((dialog) => {
  const closeButton = dialog.querySelector(".dialog-close");

  closeButton.addEventListener("click", () => dialog.close());

  // Cierra la ficha si se hace clic en el fondo oscuro.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
