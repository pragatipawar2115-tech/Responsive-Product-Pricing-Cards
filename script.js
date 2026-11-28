const toggle = document.getElementById('billingToggle');
toggle.addEventListener('change', () => {
  const yearly = toggle.checked;
  document.querySelectorAll('.amount').forEach(el => el.textContent = yearly ? el.dataset.year : el.dataset.month);
  document.querySelectorAll('[data-bill]').forEach(el => {
    const base = Number(el.dataset.bill);
    const price = yearly ? Math.round(base * 0.8) : base;
    el.textContent = `$${price} ${yearly ? 'per month, billed yearly' : 'monthly'}`;
  });
  document.querySelectorAll('.period').forEach(el => el.textContent = yearly ? '/month, yearly' : '/month');
});
