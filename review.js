'use strict';
const byId = id => document.getElementById(id);
const output = byId('open');
const fields = Array.from(document.querySelectorAll('#review input[type=checkbox]'));
const labels = JSON.parse(byId('labels').textContent);
const items = fields.map(field => field.closest('label').textContent.trim());
function show(region, title, values) {
  const heading = document.createElement('h3');
  heading.textContent = title;
  const list = document.createElement('ul');
  for (const value of values) {
    const line = document.createElement('li');
    line.textContent = value;
    list.append(line);
  }
  region.replaceChildren(heading, list);
  region.focus();
}
function update() {
  const count = fields.filter(field => field.checked).length;
  byId('progress').textContent = labels[2] + ' · ' + count + ' / ' + fields.length;
  output.replaceChildren();
}
byId('review').addEventListener('input', update);
byId('review').addEventListener('reset', event => { event.preventDefault(); for (const field of fields) { field.checked = false; } update(); });
byId('review').addEventListener('submit', event => {
  event.preventDefault();
  const pending = items.filter((_, index) => !fields[index].checked);
  if (pending.length) {
    show(output, labels[3], pending);
  } else {
    show(output, labels[2] + ' · 4 / 4', [labels[4]]);
  }
});
update();
