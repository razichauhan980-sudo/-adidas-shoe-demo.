// Sticky Add to Cart for Mobile
document.addEventListener('DOMContentLoaded', function() {
  const addToCartBtn = document.querySelector('.product-form__submit');
  const stickyBar = document.createElement('div');
  stickyBar.className = 'sticky-cart-mobile';
  stickyBar.innerHTML = '<button class="btn">Add to Cart - $29.99</button>';
  stickyBar.style.cssText = `
    position: fixed; bottom: 0; left: 0; right: 0; background: white; padding: 10px; 
    box-shadow: 0 -2px 5px rgba(0,0,0,0.1); display: none; z-index: 1000;
  `;
  document.body.appendChild(stickyBar);

  // Show on mobile scroll
  window.addEventListener('scroll', function() {
    if (window.innerWidth < 768 && window.scrollY > 200) {
      stickyBar.style.display = 'block';
    } else {
      stickyBar.style.display = 'none';
    }
  });

  // Link to actual add-to-cart
  stickyBar.querySelector('.btn').addEventListener('click', function() {
    addToCartBtn.click();
  });
});
