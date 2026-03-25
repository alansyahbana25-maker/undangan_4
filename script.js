// Initialize Animate on Scroll (AOS) for smooth fading effects
AOS.init({
    once: true,    // Whether animation should happen only once - while scrolling down
    offset: 50,    // Offset (in px) from the original trigger point
    duration: 800, // Values from 0 to 3000, with step 50ms
});

// --- Countdown Engine ---
// Set target event date (e.g., Dec 12, 2026 08:00:00)
const countDownDate = new Date("Dec 12, 2026 08:00:00").getTime();

// Update the countdown every 1 second
const countdownFn = setInterval(function() {
    // Get today's date and time
    const now = new Date().getTime();
    
    // Find the distance between now and the count down date
    const distance = countDownDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Ensure elements exist before updating (safety check)
    const elDays = document.getElementById("days");
    if (elDays) {
        // Output the result and pad with 0 if single digit
        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    }

    // If the countdown is over, rewrite the content
    if (distance < 0) {
        clearInterval(countdownFn);
        const countdownContainer = document.getElementById("countdown");
        if (countdownContainer) {
            countdownContainer.innerHTML = "<div class='time-box'><span class='time-value'>Acara</span><span class='time-label'>Dimulai</span></div>";
        }
    }
}, 1000);


// --- RSVP Form Handling to WhatsApp ---
const rsvpForm = document.getElementById('rsvpForm');
const formSuccess = document.getElementById('formSuccess');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const btnSubmit = rsvpForm.querySelector('.btn-submit');
        btnSubmit.innerText = "Mengirim...";
        btnSubmit.disabled = true;
        
        // Ambil data Form
        const name = document.getElementById('name').value;
        const guests = document.getElementById('guests').value;
        const message = document.getElementById('message').value;
        
        // Format Pesan WhatsApp
        const phoneNumber = "6281234567890"; // Ganti dengan No HP Anda
        const waText = `Halo! Saya ingin konfirmasi kehadiran acara pernikahan.\n\n*Nama:* ${name}\n*Jumlah Tamu:* ${guests} Orang\n*Pesan & Doa:* ${message}\n\nTerima kasih.`;
        const encodedText = encodeURIComponent(waText);
        
        // Buka WhatsApp API di tab baru
        const waUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
        window.open(waUrl, '_blank');

        setTimeout(() => {
            // Tampilkan UI Sukses
            rsvpForm.style.display = 'none';
            formSuccess.classList.remove('hidden');
            formSuccess.classList.add('reveal-on-load');
            
            btnSubmit.innerText = "Kirim Konfirmasi";
            btnSubmit.disabled = false;
        }, 1000);
    });
}


// --- Copy Text Functionality ---
function copyText(button) {
    const textToCopy = button.getAttribute('data-copy');
    
    // Create a temporary textarea to copy text
    const tempInput = document.createElement("textarea");
    tempInput.value = textToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    
    try {
        document.execCommand("copy");
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }
    
    document.body.removeChild(tempInput);
    
    // Show notification
    const notification = document.getElementById('copyNotification');
    if (notification) {
        notification.classList.add('show');
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    // Temporary button state
    const originalText = button.innerText;
    button.innerText = "Tersalin!";
    setTimeout(() => {
        button.innerText = originalText;
    }, 2000);
}

// --- Cover Page & Nav Bar Logic ---
document.addEventListener("DOMContentLoaded", () => {
    // 1. Get Guest Name from URL parameter (e.g., ?to=Jhon+Doe)
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to') || 'Tamu Undangan / Sahabat';
    const guestNameElement = document.getElementById('guestName');
    if (guestNameElement) {
        guestNameElement.innerText = guestName;
    }

    // 2. Handle 'Buka Undangan' Button
    const btnOpen = document.getElementById('btnOpen');
    const coverPage = document.getElementById('coverPage');
    if (btnOpen && coverPage) {
        btnOpen.addEventListener('click', () => {
            document.body.classList.remove('no-scroll');
            coverPage.classList.add('hidden');
        });
    }

    // 3. Navigation Intersection Observer
    const sections = document.querySelectorAll('section, .hero');
    const navItems = document.querySelectorAll('.nav-item');
    
    if ("IntersectionObserver" in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.3
        };
        
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute('id');
                    navItems.forEach(item => {
                        item.classList.remove('active');
                        if (item.getAttribute('href') === `#${currentId}`) {
                            item.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);
        
        sections.forEach(sec => {
            if(sec.getAttribute('id')) {
                sectionObserver.observe(sec);
            }
        });
    }
});
