function loadReview() {
    let savedName = localStorage.getItem('reviewName')

    if (savedName != null) {
        document.getElementById('name').value = savedName
        document.getElementById('email').value = localStorage.getItem('reviewEmail')
        document.getElementById('review-text').value = localStorage.getItem('reviewText')
        document.getElementById('form-greeting').textContent = 'Последний отзыв оставил(а): ' + savedName
    }
}

function saveReview(name, email, review) {
    localStorage.setItem('reviewName', name)
    localStorage.setItem('reviewEmail', email)
    localStorage.setItem('reviewText', review)
}
