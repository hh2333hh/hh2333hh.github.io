document.querySelectorAll('.pythagoras').forEach(figure => {
  const layers = figure.querySelectorAll('.pythagoras-crown > use');
  const controls = figure.querySelector('.pythagoras-controls');
  const buttons = controls.querySelectorAll('button');
  let count = Array.from(layers).filter(layer => !layer.hasAttribute('display')).length;

  function draw() {
    layers.forEach((layer, i) => {
      layer.setAttribute('display', i < count ? 'inline' : 'none');
    });
    controls.querySelector('output').textContent = count + ' 层';
    buttons.forEach(button => {
      const next = count + Number(button.dataset.step);
      button.disabled = next < 2 || next > layers.length;
    });
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    count += Number(button.dataset.step);
    draw();
  }));
  controls.hidden = false;
});
