let form = document.getElementById('review-form')
let message = document.getElementById('form-message')
let greeting = document.getElementById('form-greeting')

loadReview()

form.onsubmit = function(event) {
    event.preventDefault()

    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let review = document.getElementById('review-text').value

    saveReview(name, email, review)

    greeting.textContent = 'Спасибо, ' + name
    message.textContent = 'Отзыв сохранён в браузере на этом устройстве. На сервер он не отправляется.'
}
