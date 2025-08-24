const form = document.querySelector('.myForm');
const textInputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea');
const radioButtons = document.querySelectorAll('input[name="query"]');
const checkbox = document.querySelector('#checkDefault');

textInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (!input.value.trim()) input.classList.add('is-invalid');
        else input.classList.remove('is-invalid');
    });
});

radioButtons.forEach(rb => {
    rb.addEventListener('change', () => {
        document.getElementById('radioError').style.display = 'none';
    });
});

checkbox.addEventListener('change', () => {
    document.getElementById('checkboxError').style.display = 'none';
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    textInputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            valid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });

    if (![...radioButtons].some(rb => rb.checked)) {
        document.getElementById('radioError').style.display = 'block';
        valid = false;
    } else {
        document.getElementById('radioError').style.display = 'none';
    }

    if (!checkbox.checked) {
        document.getElementById('checkboxError').style.display = 'block';
        valid = false;
    } else {
        document.getElementById('checkboxError').style.display = 'none';
    }

    if (valid) {
        const toastEl = document.getElementById('successToast');
        const toast = new bootstrap.Toast(toastEl, { delay: 3000 }); // optional delay
        toast.show();
        form.reset();
    }
});
