document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const msg = document.getElementById('login-msg');

  if (!username || !password) {
    msg.innerText = 'Please fill in all fields';
    return;
  }

  // Check if username starts with a digit
  if (/^\d/.test(username)) {
    alert('Username cannot start with a digit.');
    return;
  }

  // Check if password starts with a digit
  if (/^\d/.test(password)) {
    alert('Password cannot start with a digit.');
    return;
  }

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem('currentUser', username);
      localStorage.setItem('isLoggedIn', 'true');
      location.href = 'dashboard.html';
    } else {
      msg.innerText = data.message || 'Login failed';
    }
  } catch (error) {
    msg.innerText = 'An error occurred. Please try again.';
  }
});
