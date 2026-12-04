const MSG_POSITIVE = 'Введіть додатні числа в усі поля.';

function triangleExists(a, b, c) {
  return a + b > c && a + c > b && b + c > a;
}

function heronArea(a, b, c) {
  const p = (a + b + c) / 2;
  return Math.sqrt(p * (p - a) * (p - b) * (p - c));
}

function sasArea(a, b, angleDeg) {
  return 0.5 * a * b * Math.sin((angleDeg * Math.PI) / 180);
}

function baseHeightArea(base, height) {
  return 0.5 * base * height;
}

function circumArea(a, b, c, r) {
  return (a * b * c) / (4 * r);
}

bindForm('heron', (form) => {
  const [a, b, c] = readNumbers(form, ['a', 'b', 'c']);
  if (!allPositive([a, b, c])) return showResult(form, MSG_POSITIVE, true);
  if (!triangleExists(a, b, c)) {
    return showResult(form, 'Такого трикутника не існує: сума двох сторін має бути більшою за третю.', true);
  }
  showResult(form, `S = ${fmt(heronArea(a, b, c))}`, false);
});

bindForm('sas', (form) => {
  const [a, b, angle] = readNumbers(form, ['a', 'b', 'angle']);
  if (!allPositive([a, b, angle])) return showResult(form, MSG_POSITIVE, true);
  if (angle >= 180) return showResult(form, 'Кут має бути більшим за 0° і меншим за 180°.', true);
  showResult(form, `S = ${fmt(sasArea(a, b, angle))}`, false);
});

['base-height-1', 'base-height-2'].forEach((id) => {
  bindForm(id, (form) => {
    const [base, height] = readNumbers(form, ['base', 'height']);
    if (!allPositive([base, height])) return showResult(form, MSG_POSITIVE, true);
    showResult(form, `S = ${fmt(baseHeightArea(base, height))}`, false);
  });
});

bindForm('circum', (form) => {
  const [a, b, c, r] = readNumbers(form, ['a', 'b', 'c', 'r']);
  if (!allPositive([a, b, c, r])) return showResult(form, MSG_POSITIVE, true);
  if (!triangleExists(a, b, c)) {
    return showResult(form, 'Такого трикутника не існує: сума двох сторін має бути більшою за третю.', true);
  }
  const area = circumArea(a, b, c, r);

  const realR = (a * b * c) / (4 * heronArea(a, b, c));
  const note = Math.abs(realR - r) > 1e-6 * realR
    ? `Для таких сторін радіус описаного кола дорівнює ${fmt(realR)}, а не ${fmt(r)}.`
    : '';
  showResult(form, `S = ${fmt(area)}`, false, note);
});