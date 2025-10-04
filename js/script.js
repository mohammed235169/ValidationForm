function checkForm() {
    // Username
    var username = document.getElementById('username');
    var usernameMsg = document.getElementById('usernameError');
    var usernameIcon = document.getElementById('usernameIcon');
    var name = username.value.trim();

    usernameMsg.style.display = 'none';
    usernameMsg.textContent = '';
    usernameIcon.style.display = 'none';
    username.classList.remove('invalid');

    if (name.length < 3) {
        usernameMsg.style.display = 'block';
        usernameMsg.textContent = 'Username must be at least 3 characters long';
        usernameIcon.style.display = 'inline';
        username.classList.add('invalid');
        return false;
    } else if (name.length > 10) {
        usernameMsg.style.display = 'block';
        usernameMsg.textContent = 'Username must be at most 10 characters long';
        usernameIcon.style.display = 'inline';
        username.classList.add('invalid');
        return false;
    }

    // Email
    var email = document.getElementById('email');
    var emailMsg = document.getElementById('Emailerror');
    var emailIcon = document.getElementById('Emailicon');

    emailMsg.style.display = 'none';
    emailMsg.textContent = '';
    emailIcon.style.display = 'none';
    email.classList.remove('invalid');

    if (email.value.indexOf('@') === -1) {
        emailMsg.style.display = 'block';
        emailMsg.textContent = 'Email must contain @';
        emailIcon.style.display = 'block';
        email.classList.add('invalid');
        return false;
    }

    // Mobile
    var mobile = document.getElementById('mobile');
    var mobileMsg = document.getElementById('Mobileerror');
    var mobileIcon = document.getElementById('Mobileicon');

    mobileMsg.style.display = 'none';
    mobileMsg.textContent = '';
    mobileIcon.style.display = 'none';
    mobile.classList.remove('invalid');

    if(mobile.value.length != 11){
        mobileMsg.style.display = 'block';
        mobileMsg.textContent = 'Phone number must be 11 digits';
        mobileIcon.style.display = 'block';
        mobile.classList.add('invalid');
        return false;
    }

    // Password
    var password = document.getElementById('password');
    var passwordMsg = document.getElementById('Passworderror');
    var passwordIcon = document.getElementById('Passwordicon');

    passwordMsg.style.display = 'none';
    passwordMsg.textContent = '';
    passwordIcon.style.display = 'none';
    password.classList.remove('invalid');

    if (password.value.length < 6) {
        passwordMsg.style.display = 'block';
        passwordMsg.textContent = 'Password must be at least 6 characters';
        passwordIcon.style.display = 'block';
        password.classList.add('invalid');
        return false;
    }

    // Confirm password
    var confirmPassword = document.getElementById('confirmpassword');
    var confirmMsg = document.getElementById('Confirmerror');
    var confirmIcon = document.getElementById('Confirmicon');

    confirmMsg.style.display = 'none';
    confirmMsg.textContent = '';
    confirmIcon.style.display = 'none';
    confirmPassword.classList.remove('invalid');

    if(confirmPassword.value !== password.value){
        confirmMsg.style.display = 'block';
        confirmMsg.textContent = 'Passwords do not match';
        confirmIcon.style.display = 'block';
        confirmPassword.classList.add('invalid');
        return false;
    }
    
}

function populateDOB() {
    // days
    let select1 = document.getElementById('day');
    
    for (let i = 1 ; i <= 31 ; i++) {
        let option = document.createElement('option');
        option.textContent = i;
        select1.appendChild(option);
    }
    // months
    let select2 = document.getElementById('month');
    let months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];
    
    for (let i = 0; i < months.length; i++) {
        let option = document.createElement('option');
        option.textContent = months[i];               
        select2.appendChild(option);
    }
    // years
    let select3 = document.getElementById('year');
    
    for (let i = 1960 ; i <= 2025 ; i++) {
        let option = document.createElement('option');
        option.textContent = i;
        select3.appendChild(option);
    }
}

window.onload = populateDOB;




document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('focus', () => {
        input.classList.remove('invalid');

        let errorMsg = input.parentElement.querySelector('.error');
        let errorIcon = input.parentElement.querySelector('i');

        if (errorMsg) errorMsg.style.display = 'none';
        if (errorIcon) errorIcon.style.display = 'none';
    });
});
