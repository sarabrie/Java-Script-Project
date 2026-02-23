const loginButton = document.getElementById("loginButton");
loginButton.onclick = (event) => {
    event.preventDefault();
    const name = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if (name && password) {
        if (localStorage.getItem(password) === name) {
            window.location.href = './menu.html';
        }
        else {
            alert('Invalid username or password.');
        }
    }
    else {
        alert('Please fill in all fields.');
    }
}

const signInButton = document.getElementById("signInButton");
signInButton.onclick = (event) => {
    const name = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if (name && password) {
        if (localStorage.getItem(password)) {
            alert('Error! Please choose a different password.');
        }
        else {
            localStorage.setItem(password, name);
            alert('Signed in successfully!');
        }
    }
    else {
        alert('Please fill in all fields.');
    }
}
