const BASE_URL = "https://newsapi.org/v2";
const API_KEY = "8306676df2924226913460bd5098b3ac";
const form = document.querySelector(".js-search-form")
const input = document.querySelector("#searchQuery")
const list = document.querySelector(".js-articles-container")
const buttonLoadMore = document.querySelector("[data-action='load-more']")
const btnSpiner = document.querySelector(".spinner")
let query = 'cat'
let page = 1
buttonLoadMore.classList.add('is-hidden')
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


form.addEventListener("submit", onSubmitForm)
buttonLoadMore.addEventListener("click", onBtn)



function onSubmitForm(ev) {
    ev.preventDefault()
    const value = input.value
    console.log(value);
    if (value === '') {
        alert("Enter something!")
        return
    }
    query = value
    page = 1
    list.innerHTML = ''
    fetchArticles()
    .then((result) => {
        console.log(result.articles);
        createMarkup(result.articles)
    })
buttonLoadMore.classList.remove('is-hidden')
}

function onBtn(params) {
    console.log("GO");
    page += 1
btnSpiner.classList.remove('is-hidden')
    fetchArticles()
    .then((result) => {
        console.log(result.articles)
        createMarkup(result.articles)
        
btnSpiner.classList.add('is-hidden')
    })
}

function createMarkup(articles) {
    const markup = articles.map((item) => {
        return `<li>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">
          <article>
            <img src="${item.urlToImage}" alt="" width="480" />
            <h2>${item.title}</h2>
            <p>Posted by: ${item.author}</p>
            <p>${item.description}</p>
          </article>
        </a>
      </li>`
    }).join("")


    list.insertAdjacentHTML("beforeend", markup)
    
}



function fetchArticles(params) {
    return fetch(`${BASE_URL}/everything?q=${query}&pageSize=12&page=${page}&apiKey=${API_KEY}`)
    .then((data) => {
        return data.json()
    })
    
}