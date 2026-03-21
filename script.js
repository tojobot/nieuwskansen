function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById('form-status');
  const data = Object.fromEntries(new FormData(form).entries());
  localStorage.setItem('nieuwskansen-waitlist', JSON.stringify(data));
  status.textContent = 'Opgeslagen. Koppel hierna je echte e-mailtool of CRM.';
  form.reset();
}
