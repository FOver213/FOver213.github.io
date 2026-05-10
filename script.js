const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

const filterBtn = document.getElementById('filterBtn');
const cards = document.querySelectorAll('.card');

let activeFilter = false;

filterBtn.addEventListener('click', () => {

  activeFilter = !activeFilter;

  if (activeFilter) {

    filterBtn.textContent = 'Показать все';

    cards.forEach(card => {

      const time = Number(card.dataset.time);

      if (time > 30) {
        card.classList.add('hidden');
      }

    });

  } else {

    filterBtn.textContent = 'Только быстрые';

    cards.forEach(card => {
      card.classList.remove('hidden');
    });

  }

});

const buttons = document.querySelectorAll('.card-btn');

buttons.forEach(button => {

  button.addEventListener('click', () => {
    alert('Рецепт скоро откроется 🍽️');
  });

});