const buttons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    cards.forEach((card) => {
      const types = card.dataset.type.split(' ');
      const show = filter === 'all' || types.includes(filter);
      card.classList.toggle('hide', !show);
    });
  });
});
