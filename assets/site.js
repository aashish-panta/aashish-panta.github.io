// Abstract / Reflections tabs: abstract shows by default.
document.querySelectorAll('.paper').forEach(function (paper) {
  var buttons = paper.querySelectorAll('.tabs button');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      paper.querySelectorAll('.panel').forEach(function (p) {
        p.hidden = p.dataset.name !== btn.dataset.panel;
      });
    });
  });
});

// Click a thumbnail to see it full size.
var box = document.getElementById('lightbox');
if (box) {
  document.querySelectorAll('.thumb img').forEach(function (img) {
    img.addEventListener('click', function () {
      box.querySelector('img').src = img.src;
      box.querySelector('img').alt = img.alt;
      var cap = img.parentElement.querySelector('figcaption');
      box.querySelector('p').textContent = cap ? cap.textContent : '';
      box.showModal();
    });
  });
  box.addEventListener('click', function () { box.close(); });
}
