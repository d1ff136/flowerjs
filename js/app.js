// === API ===
const BOUQUETS_API = 'https://flower-design.free.beeceptor.com/bouquets';
const REVIEWS_API  = 'https://flower-design.free.beeceptor.com/reviews';  
const POST_URL     = 'https://jsonplaceholder.typicode.com/comments';     

// === елементи ===
const catalogDiv     = document.getElementById('catalog-div');
const reviewsDiv     = document.getElementById('reviews-data');
const reviewForm     = document.getElementById('review-form');
const burgerBtn      = document.querySelector('#header-button-area button');
const burgerMenu     = document.getElementById('burger-menu');

let allReviews = [];
let currentPage = 0;
const PER_PAGE = 5;

// ===бургер-меню===
burgerBtn?.addEventListener('click', () => {
  burgerMenu.classList.toggle('burger-menu-hidden');
  burgerMenu.classList.toggle('burger-menu-show');
});

// ===завантаження каталогу===
async function loadBouquets() {
  try {
    const res = await fetch(BOUQUETS_API);
    const bouquets = await res.json();

    catalogDiv.innerHTML = '';
    bouquets.forEach(b => {
      const article = document.createElement('article');
      article.innerHTML = `
        <img src="${b.image}" alt="${b.name}">
        <h3>${b.name}</h3>
        <p class="price">${b.price} грн</p>
        <button class="order-btn">Замовити</button>
      `;
      catalogDiv.appendChild(article);
    });
  } catch (err) {
    console.error('Помилка каталогу:', err);
    catalogDiv.innerHTML = '<p>Не вдалося завантажити каталог</p>';
  }
}

// ===відображення відгуків (по 5) ===
function showReviews() {
  reviewsDiv.innerHTML = '';
  const start = currentPage * PER_PAGE;
  const end = start + PER_PAGE;
  const pageReviews = allReviews.slice(start, end);

  pageReviews.forEach(r => {
    const block = document.createElement('blockquote');
    block.innerHTML = `
      <p style="margin-bottom: 10px;"><small>${r.name}</small></p>
      <p>"${r.body}"</p>
    `;
    reviewsDiv.appendChild(block);
  });
}

// ===завантаження відгуків з beeceptor ===
async function loadReviews() {
  try {
    const res = await fetch(REVIEWS_API);
    allReviews = await res.json();
    currentPage = 0;
    showReviews();
  } catch (err) {
    console.error('Помилка відгуків:', err);
  }
}


// ===додавання нового відгуку===
reviewForm?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nameInput = document.getElementById('review-name');
  const textInput = document.getElementById('review-text');

  const name = nameInput.value.trim();
  const body = textInput.value.trim();

  if (!name || !body) {
    alert('Заповніть усі поля!');
    return;
  }

  try {
    const res = await fetch(POST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, body })
    });

    const newReview = await res.json();  

    allReviews.unshift(newReview);      
    currentPage = 0;
    showReviews();

    reviewForm.reset();
    alert('Дякуємо за ваш відгук!');
  } catch (err) {
    alert('Відгук надіслано (демо-режим)');
  }
});

// === старт ===
document.addEventListener('DOMContentLoaded', () => {
  loadBouquets();
  loadReviews();
});