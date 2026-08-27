document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent default form submission

        formStatus.textContent = 'Submitting...';
        formStatus.className = '';

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value,
        };

        try {
            const response = await fetch('/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (result.success) {
                formStatus.textContent = result.message;
                formStatus.className = 'success';
                contactForm.reset(); // Clear the form
            } else {
                formStatus.textContent = result.message || 'An unknown error occurred.';
                formStatus.className = 'error';
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            formStatus.textContent = 'Network error or server is unreachable.';
            formStatus.className = 'error';
        }
    });
});