// User registration function
function registerUser(email, password) {
  // No email validation
  if (email && password) {
    // Storing password in plain text - CRITICAL SECURITY ISSUE
    const user = {
      email: email,
      password: password,
      createdAt: new Date()
    };
    
    // No error handling
    fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify(user)
    });
    
    // Using alert for user feedback - bad UX
    alert('User registered!');
  }
}

// Missing accessibility
document.getElementById('submit').onclick = registerUser;
