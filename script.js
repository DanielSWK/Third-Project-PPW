const ratings = document.querySelectorAll('.rating');
const ratingContainer = document.querySelector('.rating-container');
const sendBtn = document.querySelector('#send');
const panel = document.querySelector('#panel');
let selectedRating = 'Satisfied';

ratingContainer.addEventListener('click', (e) => {
    if(e.target.parentNode.classList.contains('rating')) {
    removActive();
    // console.log(e.target.nextElementSibli1ng.innerHTML);
    e.target.parentNode.classList.add('active')
    selectedRating = e.target.nextElementSibling.innerHTML
}
})

sendBtn.addEventListener('click', (e) => {
    panel.innerHTML = `
    <i class="fas fa-heart"></i>
    <strong>Thank you for your feedback!</strong>
    <br/>
    <strong>Feedback: ${selectedRating}</strong>
    <p>We'll use your feedback to improve our customer support</p>
    `
})  

function removActive() {
    for(let i = 0; i < ratings.length; i++) {
        ratings[i].classList.remove('active');
    }
}







