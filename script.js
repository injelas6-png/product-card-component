const cartBtn = document.getElementById('cartBtn');
const btnText = document.getElementById('btnText');

let added = false;

cartBtn.addEventListener('click', () => {
  added = !added;
  btnText.textContent = added ? '✓ Added to Cart' : 'Add to Cart';
  cartBtn.classList.toggle('added', added);
});