function isPalindrome(str) {
  if (str.startsWith('-')) return false;
  return str === [...str].reverse().join('');
}

function isAnagram(first, second) {
  const norm = (w) => [...w.toLowerCase()].sort().join('');
  return norm(first) === norm(second);
}

function fibonacci(n) {
  let a = 1n;
  let b = 1n;
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return n <= 2 ? 1n : b;
}

function fibIndex(x) {
  let a = 1n;
  let b = 1n;
  let i = 1;
  while (a < x) {
    [a, b] = [b, a + b];
    i++;
  }
  return a === x ? i : 0;
}

const INT_RE = /^-?\d+$/;

bindForm('palindrome', (form) => {
  const value = form.elements.value.value.trim();
  if (!INT_RE.test(value)) return showResult(form, 'Введіть ціле число.', true);
  const yes = isPalindrome(value);
  showResult(form, yes ? 'Число є паліндромом' : 'Число не є паліндромом', !yes);
});

bindForm('anagram', (form) => {
  const first = form.elements.first.value.trim();
  const second = form.elements.second.value.trim();
  if (!first || !second) return showResult(form, 'Введіть обидва слова.', true);
  const ok = isAnagram(first, second);
  showResult(form, ok ? 'анаграма' : 'не анаграма', !ok);
});

bindForm('fib-nth', (form) => {
  const n = Number(form.elements.n.value);
  if (!Number.isInteger(n) || n < 1 || n > 10000) {
    return showResult(form, 'Введіть ціле число від 1 до 10000.', true);
  }
  showResult(form, `F(${n}) = ${fibonacci(n)}`, false);
});

bindForm('fib-check', (form) => {
  const value = form.elements.value.value.trim();
  if (!/^\d+$/.test(value)) return showResult(form, 'Введіть невід’ємне ціле число.', true);
  const idx = fibIndex(BigInt(value));
  showResult(
    form,
    idx ? `Так, число належить послідовності Фібоначчі` : 'Ні, число не належить послідовності Фібоначчі',
    !idx,
    idx ? `Його номер у послідовності: ${idx}` : ''
  );
});