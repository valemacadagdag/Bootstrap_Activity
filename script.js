// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', function () {
    // Get all forms with class 'needs-validation'
    const forms = document.querySelectorAll('.needs-validation');

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                // If valid
                alert('Form submitted successfully!');
                form.reset();
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
                modal.hide();
            }

            form.classList.add('was-validated');
        }, false);
    });

    // Character count check for message
    const messageField = document.getElementById('message');
    messageField.addEventListener('input', function() {
        if(this.value.length < 20) {
            this.setCustomValidity('Message must be at least 20 characters.');
        } else {
            this.setCustomValidity('');
        }
    });
});