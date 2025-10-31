// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.querySelector('nav');
    
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function() {
            nav.classList.toggle('open');
        });
    }
    
    // Handle form submission for share page
    const experienceForm = document.getElementById('experienceForm');
    if (experienceForm) {
        experienceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const country = document.getElementById('country').value;
            const experience = document.getElementById('experience').value;
            
            // Simple validation
            if (!name || !country || !experience) {
                alert('Please fill in all required fields: Name, Country, and Experience');
                return;
            }
            
            // Show success message
            alert('Thank you for sharing your experience! Your submission has been received.');
            
            // Reset the form
            experienceForm.reset();
        });
    }
});