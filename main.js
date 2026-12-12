const topic = document.querySelector('#topic');
function updateFields() {
  document.querySelector('#preference').hidden = topic.selectedIndex !== 1;
}
topic.addEventListener('change', updateFields);
for (const link of document.querySelectorAll('[data-topic]')) {
  link.addEventListener('click', () => {
    topic.selectedIndex = Number(link.dataset.topic);
    const shade = link.querySelector('b');
    if (shade) document.querySelector('#coat').value = shade.textContent;
    updateFields();
  });
}
updateFields();
