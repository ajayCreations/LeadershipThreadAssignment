// DOM Elements
const form = document.getElementById('profileForm');
const successDialog = document.getElementById('successDialog');
const modalContent = document.getElementById('modalContent');
const cancelBtn = document.getElementById('cancelBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalCloseBtn = document.getElementById('modalCloseBtn');

// Validation Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10 && cleaned.length <= 15;
}

// Error Handling Functions
function showError(fieldId, errorId) {
    document.getElementById(fieldId).classList.add('error');
    document.getElementById(errorId).classList.add('show');
}

function hideError(fieldId, errorId) {
    document.getElementById(fieldId).classList.remove('error');
    document.getElementById(errorId).classList.remove('show');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function () {
    // Email validation on blur
    document.getElementById('email').addEventListener('blur', function () {
        if (!validateEmail(this.value) && this.value !== '') {
            showError('email', 'emailError');
        } else if (this.value !== '') {
            hideError('email', 'emailError');
        }
    });

    // Phone validation on blur
    document.getElementById('mobile').addEventListener('blur', function () {
        if (!validatePhone(this.value) && this.value !== '') {
            showError('mobile', 'mobileError');
        } else if (this.value !== '') {
            hideError('mobile', 'mobileError');
        }
    });

    // Form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        handleFormSubmission();
    });

    // Cancel button
    cancelBtn.addEventListener('click', resetForm);

    // Modal close buttons
    closeModalBtn.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);

    // Close modal when clicking on backdrop
    successDialog.addEventListener('click', function (e) {
        const dialogDimensions = successDialog.getBoundingClientRect();
        if (e.clientX < dialogDimensions.left ||
            e.clientX > dialogDimensions.right ||
            e.clientY < dialogDimensions.top ||
            e.clientY > dialogDimensions.bottom) {
            closeModal();
        }
    });
});

// Form Submission Handler
function handleFormSubmission() {
    let isValid = true;

    // Get all field values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const role = document.getElementById('role').value;
    const specialty = document.getElementById('specialty').value;
    const state = document.getElementById('state').value;
    const city = document.getElementById('city').value;

    // Validate each field
    if (!firstName) {
        showError('firstName', 'firstNameError');
        isValid = false;
    } else {
        hideError('firstName', 'firstNameError');
    }

    if (!lastName) {
        showError('lastName', 'lastNameError');
        isValid = false;
    } else {
        hideError('lastName', 'lastNameError');
    }

    if (!email || !validateEmail(email)) {
        showError('email', 'emailError');
        isValid = false;
    } else {
        hideError('email', 'emailError');
    }

    if (!mobile || !validatePhone(mobile)) {
        showError('mobile', 'mobileError');
        isValid = false;
    } else {
        hideError('mobile', 'mobileError');
    }

    if (!role) {
        showError('role', 'roleError');
        isValid = false;
    } else {
        hideError('role', 'roleError');
    }

    if (!specialty) {
        showError('specialty', 'specialtyError');
        isValid = false;
    } else {
        hideError('specialty', 'specialtyError');
    }

    if (!state) {
        showError('state', 'stateError');
        isValid = false;
    } else {
        hideError('state', 'stateError');
    }

    if (!city) {
        showError('city', 'cityError');
        isValid = false;
    } else {
        hideError('city', 'cityError');
    }

    // Show success modal if all validations pass
    if (isValid) {
        showSuccessModal();
    }
}

// Success Modal Function
function showSuccessModal() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const role = document.getElementById('role').value;
    const specialty = document.getElementById('specialty').value;
    const producer = document.getElementById('producer').checked ? 'Yes' : 'No';
    const state = document.getElementById('state').value;
    const city = document.getElementById('city').value;

    modalContent.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">Full Name:</div>
            <div class="detail-value">${firstName} ${lastName}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Email:</div>
            <div class="detail-value">${email}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Mobile:</div>
            <div class="detail-value">${mobile}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Primary Role:</div>
            <div class="detail-value">${role}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Specialty:</div>
            <div class="detail-value">${specialty}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Producer:</div>
            <div class="detail-value">${producer}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Location:</div>
            <div class="detail-value">${city}, ${state}</div>
        </div>
    `;

    successDialog.showModal();
}

// Close Modal Function
function closeModal() {
    successDialog.close();
}

// Reset Form Function
function resetForm() {
    form.reset();
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.classList.remove('show');
    });
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
    });
}