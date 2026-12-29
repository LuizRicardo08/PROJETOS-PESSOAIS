const containerModal = document.querySelector(".container-modal");
const openModalButton = document.querySelector(".open-modal");
const closeModalButton = document.querySelector(".close-modal");

openModalButton.addEventListener("click", () =>
{
    containerModal.classList.add("modal-opened");
});

closeModalButton.addEventListener("click", () =>
{
    containerModal.classList.remove("modal-opened");
});

containerModal.addEventListener("click", () =>
{
    containerModal.classList.remove("modal-opened");
});