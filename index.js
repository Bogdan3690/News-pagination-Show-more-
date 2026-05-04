const BASE_URL = "https://newsapi.org/v2";
const API_KEY = "8306676df2924226913460bd5098b3ac";
const form = document.querySelector(".js-search-form")
const input = document.querySelector("#searchQuery")
const list = document.querySelector(".js-articles-container")
const buttonLoadMore = document.querySelector(".btn-primary")
const btnSpiner = document.querySelector(".spinner")
const query = 'cat'
console.log(btnSpiner);



/*\\
 * - Пагінація
 1. Отримати посилання на елементи
 2. Зробити запит за новинами, зробити ф-ю, яка буде шукати articles
 * - вказати параметри сторінка і кількість на сторінці
 4. Обробка submit форми - Завантажуємо статті при надсиланні форми
 5.  Завантажуємо статті при натисканні на кнопку «Завантажити ще»
 * - Оновлюємо сторінку в параметрах запиту
 3. Створити ф-ю renderMarkup - Малюємо статті
 * - Скидаємо значення при пошуку за новим критерієм

// ДОДАТКОВО
// Валідація інпуту
// Налаштувати появу і зникненя кнопки load more
// Налаштувати спінер
// Слідкувати за правильною сторінкою(скидати значення page)*/

function fetchArticles(params) {
    return fetch(`${BASE_URL}/everything?q=${query}&apiKey=${API_KEY}`)
}

fetchArticles()