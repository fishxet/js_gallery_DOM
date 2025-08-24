'use strict';

const gallery = document.querySelector('.gallery');
const largImg = document.getElementById('largeImg');

gallery.addEventListener('click', (click) => {
  click.preventDefault();

  const target = click.target;

  largImg.src = target.closest('a').href;
});
