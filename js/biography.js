let moreButton = document.getElementById('more-button')
let moreText = document.getElementById('more-text')

moreButton.onclick = function() {
    if (moreText.hidden == true) {
        moreText.hidden = false
        moreButton.textContent = 'Скрыть историю'
    } else {
        moreText.hidden = true
        moreButton.textContent = 'Показать интересную историю'
    }
}
