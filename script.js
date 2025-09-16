// Add event listener to the send button
document.querySelector('button').addEventListener('click', (e) => {
  e.preventDefault();
  const email = document.querySelector('input[type="email"]').value;
  const message = document.querySelector('textarea').value;
  // Send email using a service like EmailJS or backend API
  console.log(`Email: ${email}, Message: ${message}`);
});