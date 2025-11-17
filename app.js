const BOUQUETS_API = 'https://flower-design.free.beeceptor.com/bouquets';
const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments';

const catalogDiv = document.getElementById('catalog-div');
const reviewsDiv = document.getElementById('reviews-data');
let allComments = [];
let current = 0;

// Бургер-меню
document.querySelector('#header-button-area button')?.addEventListener('click', () => {
  document.getElementById('burger-menu').classList.toggle('burger-menu-hidden');
  document.getElementById('burger-menu').classList.toggle('burger-menu-show');
});

// Каталог
async function loadBouquets() {
  const res = await fetch(BOUQUETS_API);
  const data = await res.json();
  catalogDiv.innerHTML = '';
  data.forEach(b => {
    catalogDiv.innerHTML += `
      <article>
        <img src="${b.image}" alt="${b.name}">
        <h3>${b.name}</h3>
        <p class="price">${b.price} грн</p>
        <button>Замовити</button>
      </article>
    `;
  });
}

// Відгуки
function showComments() {
  reviewsDiv.innerHTML = '';
  const end = Math.min(current + 5, allComments.length);
  for (let i = current; i < end; i++) {
    const c = allComments[i];
    reviewsDiv.innerHTML += `
      <blockquote>
        <p style="margin-bottom:10px"><small>${c.name}</small></p>
        <p>"${c.body}"</p>
      </blockquote>
    `;
  }
}

document.getElementById('prev-btn')?.addEventListener('click', () => {
  if (current >= 5) { current -= 5; showComments(); }
});
document.getElementById('next-btn')?.addEventListener('click', () => {
  if (current + 5 < allComments.length) { current += 5; showComments(); }
});

async function loadComments() {
  const res = await fetch(COMMENTS_URL);
  allComments = await res.json();
  showComments();
}

// Новий відгук
document.querySelector('#reviews form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const body = document.getElementById('review').value.trim();
  if (!name || !body) return;

  const res = await fetch(COMMENTS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, body })
  });
  const newComm = await res.json();
  allComments.unshift(newComm);
  current = 0;
  showComments();
  e.target.reset();
  alert('Дякуємо за відгук! ❤️');
});

// Старт
document.addEventListener('DOMContentLoaded', () => {
  loadBouquets();
  loadComments();
});