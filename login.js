function login(username, password) {
  // Missing input validation
  if (username && password) {
    // Storing password in plain text - security issue!
    localStorage.setItem('password', password);
    
    // No error handling
    fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({username, password})
    });
  }
}
