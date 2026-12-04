function showResult(form, text, isError, note) {
  const out = form.querySelector('.result');
  out.dataset.state = isError ? 'error' : 'ok';
  out.textContent = text;
  if (note) {
    const small = document.createElement('small');
    small.textContent = note;
    out.appendChild(small);
  }
}

function readNumbers(form, names) {
  return names.map((n) => Number(form.elements[n].value.replace(',', '.')));
}

function allPositive(values) {
  return values.every((v) => Number.isFinite(v) && v > 0);
}

function fmt(x) {
  return String(Number(x.toFixed(6)));
}

function bindForm(id, handler) {
  const form = document.getElementById(id);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handler(form);
  });
}