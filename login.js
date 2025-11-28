function login(username, password) {
  // Added validation
  if (!username || !password) {
    alert('Please enter both username and password');
    return;
  }
  
  // Still has security issue - storing password
  localStorage.setItem('password', password);
  
  // Added error handling
  fetch('/api/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({username, password})
  })
  .then(response => response.json())
  .catch(error => console.error('Login failed:', error));
}
