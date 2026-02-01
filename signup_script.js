const usernameRegex = /^[A-Z][A-Za-z0-9_]*$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function validateSignup(username, password) {
    if (!usernameRegex.test(username)) {
        return "Username must start with a capital letter and contain only letters, digits, or underscores after.";
    }
    if (!passwordRegex.test(password)) {
        return "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character.";
    }
    return null; // valid
}

function showValidationMessage(inputId, messageId, message) {
    const input = document.getElementById(inputId);
    const msgElement = document.getElementById(messageId);
    if (message) {
        msgElement.innerText = message;
        input.style.borderColor = 'red';
    } else {
        msgElement.innerText = '';
        input.style.borderColor = '';
    }
}

document.getElementById('new-username').addEventListener('input', function() {
    const username = this.value.trim();
    const error = usernameRegex.test(username) ? null : "Username must start with a capital letter and contain only letters, digits, or underscores after.";
    showValidationMessage('new-username', 'signup-msg', error);
});

document.getElementById('new-password').addEventListener('input', function() {
    const password = this.value;
    const error = passwordRegex.test(password) ? null : "Password must be at least 8 characters with at least one uppercase, one lowercase, one digit, and one special character.";
    showValidationMessage('new-password', 'signup-msg', error);
});

document.getElementById('signup-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const u = document.getElementById('new-username').value.trim();
  const p = document.getElementById('new-password').value.trim();
  const em = document.getElementById('email').value.trim();

  const validationError = validateSignup(u, p);
  if (validationError) {
    document.getElementById('signup-msg').innerText = validationError;
    return;
  }

  try {
    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({username:u, password:p, email:em})
    });
    const data = await res.json();
    if(res.ok && data.status==='ok'){
      localStorage.setItem('currentUser', u);
      const prog = await fetch('/api/get_progress/'+u).then(r=>r.json());
      localStorage.setItem('progress_'+u, JSON.stringify(prog));
      window.location.href = 'dashboard.html';
    } else {
      document.getElementById('signup-msg').innerText = data.msg || 'Signup failed';
    }
  } catch(err){
    console.error(err);
    document.getElementById('signup-msg').innerText = 'Error contacting server';
  }
});
