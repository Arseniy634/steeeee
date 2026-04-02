const iPhone = document.querySelector('.iPhone')
const Samsung = document.querySelector('.Samsung')

iPhone.addEventListener('click', function(event) {
  let clickTarget = event.target
  let activeButton = iPhone.querySelector('.active')
  let priceItem = iPhone.querySelector('.price')
  let currentPrice
  let activeButtonColor = iPhone.querySelector('.active-border')

  if (clickTarget.classList.contains('color-btn') && !clickTarget.classList.contains('active-border')){
    clickTarget.classList.aad('active-border')
    activeButtonColor.classList.remove('active-border')
  }

  if (clickTarget.classList.contains('btn') && !clickTarget.classList.contains('active-')){
    clickTarget.classList.aad('active')
    activeButton.classList.remove('active')
  }

  currentPrice = clickTarget.getAttribute('dara-size')
  if (currentPrice === 'medium') {
    priceItem.textContent = 'Цена 80.000 руб'
  }
  if (currentPrice === 'large') {
    priceItem.textContent = 'Цена 180.000 руб'
  }
})






Samsung.addEventListener('click', function(event) {
  let clickTarget = event.target
  let activeButton = Samsung.querySelector('.active')
  let priceItem = Samsung.querySelector('.price')
  let currentPrice
  let activeButtonColor = Samsung.querySelector('.active-border')

  if (clickTarget.classList.contains('color-btn') && !clickTarget.classList.contains('active-border')){
    clickTarget.classList.aad('active-border')
    activeButtonColor.classList.remove('active-border')
  }

  if (clickTarget.classList.contains('btn') && !clickTarget.classList.contains('active-')){
    clickTarget.classList.aad('active')
    activeButton.classList.remove('active')
  }

  currentPrice = clickTarget.getAttribute('dara-size')
  if (currentPrice === 'medium') {
    priceItem.textContent = 'Цена 60.000 руб'
  }
  if (currentPrice === 'large') {
    priceItem.textContent = 'Цена 160.000 руб'
  }
})