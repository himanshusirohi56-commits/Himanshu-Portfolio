// Toggle Icon Navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Scroll Sections Active Link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky Navbar
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when clicking navbar link (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Scroll Reveal Animations
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        } else {
            // Optional: remove class when scrolling up to trigger animation again
            // reveals[i].classList.remove("active");
        }
    }
}

window.addEventListener("scroll", reveal);
// Trigger reveal on load
reveal();

// Contact Form Submission (FormSubmit API)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const messageBox = document.getElementById('form-message');
    messageBox.style.display = 'block';
    messageBox.style.color = '#0ef';
    messageBox.textContent = 'Sending your message...';

    // Send form data to FormSubmit API
    fetch("https://formsubmit.co/ajax/himanshusirohi56@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: document.getElementById('senderName').value,
            email: document.getElementById('senderEmail').value,
            phone: document.getElementById('senderPhone').value,
            subject: document.getElementById('senderSubject').value,
            message: document.getElementById('senderMessage').value,
            _template: "table"
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            messageBox.textContent = 'Success! Your message has been sent.';
            // Clear form
            setTimeout(() => {
                e.target.reset();
                messageBox.style.display = 'none';
            }, 4000);
        } else {
            messageBox.style.color = 'red';
            messageBox.textContent = 'Failed to send message!';
            console.error('Error details:', data);
        }
    })
    .catch(error => {
        messageBox.style.color = 'red';
        messageBox.textContent = 'Something went wrong! Please try again later.';
        console.error('Error:', error);
    });
});

// View Credential Buttons Array Link Implementation
document.querySelectorAll('.cert-link').forEach(link => {
    link.addEventListener('click', function(e) {
        if(this.getAttribute('href') === '#') {
            e.preventDefault();
            alert('Certificate credential link will be available soon!');
        }
    });
});
