const buttons = document.querySelectorAll('.card__like-button, .card__icon-button');

buttons.forEach((button) => {
  if (button.dataset.likeBound) return;
  button.dataset.likeBound = 'true';

  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const icon = card.querySelector('.like-icon');
    const text = card.querySelector('.card__like-button .button__text');
    if (!icon || !text) return;

    const liked = icon.classList.toggle('is-liked');

    clearTimeout(button._likeTimer);
    button._likeTimer = setTimeout(() => {
      text.textContent = liked ? 'Unlike' : 'Like';
    }, 500);
  });
});