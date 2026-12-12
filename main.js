const coatInput = document.querySelector('#coat');
const preference = document.querySelector('#preference');
function syncShade() {
  const name = coatInput.value.trim().toLowerCase();
  const sample = [...document.querySelectorAll('.swatches a')].find(a => a.querySelector('b').textContent.toLowerCase() === name);
  preference.toggleAttribute('data-shade', Boolean(sample));
  preference.style.setProperty('--tone', sample ? sample.style.getPropertyValue('--tone') : '');
}
coatInput.addEventListener('input', syncShade);
syncShade();
const topic = document.querySelector('#topic');
function updateFields() {
  document.querySelector('#preference').hidden = topic.selectedIndex !== 1;
}
topic.addEventListener('change', updateFields);
for (const link of document.querySelectorAll('[data-topic]')) {
  link.addEventListener('click', () => {
    topic.selectedIndex = Number(link.dataset.topic);
    const shade = link.querySelector('b');
    if (shade) {
      coatInput.value = shade.textContent;
      syncShade();
    }
    updateFields();
  });
}
updateFields();
