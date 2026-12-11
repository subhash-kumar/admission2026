function toggleForm() {
    const title = document.getElementById('formTitle');
    const confirmGroup = document.getElementById('confirmPasswordGroup');
    const toggleBtn = document.querySelector('.facebook-form button.btn-link');
    
    if (title.innerText === 'Sign Up') {
      title.innerText = 'Login';
      confirmGroup.style.display = 'none';
      toggleBtn.innerText = 'Switch to Sign Up';
    } else {
      title.innerText = 'Sign Up';
      confirmGroup.style.display = 'block';
      toggleBtn.innerText = 'Switch to Login';
    }
  }