/**
 * IQRASH Beauty Salon - Interactive Features
 * Modern Premium Client Experience Code (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dynamic Scroll Animations ---
  const fadeElements = document.querySelectorAll('.animate-fade-in');
  
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeElements.forEach(el => scrollObserver.observe(el));


  // --- 2. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileLinks = document.querySelectorAll('.mobile-drawer-link');

  if (mobileMenuBtn && mobileMenuDrawer && closeMenuBtn) {
    const toggleMenu = () => {
      const isOpen = mobileMenuDrawer.classList.contains('translate-x-0');
      if (isOpen) {
        mobileMenuDrawer.classList.remove('translate-x-0');
        mobileMenuDrawer.classList.add('translate-x-full');
        document.body.style.overflow = '';
      } else {
        mobileMenuDrawer.classList.remove('translate-x-full');
        mobileMenuDrawer.classList.add('translate-x-0');
        document.body.style.overflow = 'hidden';
      }
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuDrawer.classList.remove('translate-x-0');
        mobileMenuDrawer.classList.add('translate-x-full');
        document.body.style.overflow = '';
      });
    });
  }


  // --- 3. Interactive Service Category Filters ---
  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceCards = document.querySelectorAll('.service-card-item');

  if (serviceTabs.length > 0 && serviceCards.length > 0) {
    serviceTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Clear active states
        serviceTabs.forEach(t => t.classList.remove('tab-active'));
        // Add active state to clicked tab
        tab.classList.add('tab-active');

        const category = tab.getAttribute('data-category');

        serviceCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            // Give a very tiny delay for fade-in effect
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
              card.classList.add('hidden');
            }, 300);
          }
        });
      });
    });
  }


  // --- 4. Custom Interactive Bridal Package Estimator ---
  const bridalBasePrice = 35000; // RS base for Luxury Bridal makeup
  const addonCheckboxes = document.querySelectorAll('.bridal-addon-checkbox');
  const bridalTotalDisplay = document.getElementById('bridal-total-price');
  const bridalInquiryBtn = document.getElementById('bridal-inquiry-btn');

  function calculateBridalTotal() {
    if (!bridalTotalDisplay) return;
    
    let total = bridalBasePrice;
    let selectedAddons = [];

    addonCheckboxes.forEach(checkbox => {
      if (checkbox.checked) {
        const price = parseInt(checkbox.getAttribute('data-price') || '0', 10);
        total += price;
        selectedAddons.push(checkbox.getAttribute('data-name'));
      }
    });

    // Animate price update
    bridalTotalDisplay.style.transform = 'scale(1.1)';
    bridalTotalDisplay.textContent = `PKR ${total.toLocaleString()}`;
    setTimeout(() => {
      bridalTotalDisplay.style.transform = 'scale(1)';
    }, 150);

    // Update WhatsApp link dynamic pre-fills
    updateBridalWhatsAppLink(total, selectedAddons);
  }

  function updateBridalWhatsAppLink(total, addons) {
    if (!bridalInquiryBtn) return;

    let addonText = '';
    if (addons.length > 0) {
      addonText = `%0A✨ Add-ons: ${addons.join(', ')}`;
    }

    const customMsg = `Hello IQRASH Beauty Salon, I would like to book a Bridal consultation. I have customized a luxury pack containing the Bridal Signature Makeup suite${addonText}.%0AApprox%20Estimated%20Price:%20PKR%20${total.toLocaleString()}%0APlease let me know your availability for booking!`;
    const finalUrl = `https://wa.me/923329990159?text=${customMsg}`;
    
    bridalInquiryBtn.setAttribute('href', finalUrl);
  }

  // Hook up event listeners for bridal additions
  addonCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', calculateBridalTotal);
  });

  // Run initial calculation to generate initial WhatsApp links
  calculateBridalTotal();


  // --- 5. Custom Smart Scheduler (Form to WhatsApp Compiler) ---
  const appointmentForm = document.getElementById('appointment-form');
  const clientNameInput = document.getElementById('appt-name');
  const clientServiceInput = document.getElementById('appt-service');
  const clientDateInput = document.getElementById('appt-date');
  const clientTimeInput = document.getElementById('appt-time');
  const schemaWhatsAppBtn = document.getElementById('submit-whatsapp-btn');

  if (appointmentForm && schemaWhatsAppBtn) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = clientNameInput ? clientNameInput.value.trim() : '';
      const service = clientServiceInput ? clientServiceInput.value : '';
      const date = clientDateInput ? clientDateInput.value : '';
      const time = clientTimeInput ? clientTimeInput.value : '';

      if (!name || !service) {
        showToast('🌸 Please fill in your name and choose a service first.');
        return;
      }

      let dateFormatted = date ? ` for ${date}` : '';
      let timeFormatted = time ? ` at ${time}` : '';

      const baseMessage = `Hello IQRASH Beauty Salon, I would like to book an appointment.%0A%0A👤 *Name*: ${encodeURIComponent(name)}%0A💅 *Desired Service*: ${encodeURIComponent(service)}${dateFormatted}${timeFormatted}%0A%0APlease confirm my appointment spot!`;
      const finalUrl = `https://wa.me/923329990159?text=${baseMessage}`;

      // Open dynamic WhatsApp url
      window.open(finalUrl, '_blank');
      showToast('💖 Redirecting to book your salon appointment via WhatsApp...');
    });
  }


  // --- 6. Soft Studio Notification Alerts (Graceful Engagement Toast) ---
  const customToast = document.getElementById('custom-toast');
  const toastText = document.getElementById('toast-message-text');

  function showToast(message) {
    if (!customToast || !toastText) return;
    toastText.textContent = message;
    customToast.classList.add('show');

    setTimeout(() => {
      customToast.classList.remove('show');
    }, 4500);
  }

  // Showcase a gentle beauty tip or studio announcement in 8 seconds
  const luxuryTips = [
    "✨ Salon Tip: Book your bridal appointment 2 months in advance to reserve our senior artists!",
    "🌸 Premium Notice: All luxury facials include a complimentary glowing rose-extract skin mask.",
    "💖 Bridal Exclusive: Enjoy a gorgeous complimentary hair touchup on all Premium Bridal packages.",
    "🌟 Summer Spa Special: Savor complimentary mint and rose drinks with every Luxury Pedicure."
  ];

  setTimeout(() => {
    const randomTip = luxuryTips[Math.floor(Math.random() * luxuryTips.length)];
    showToast(randomTip);
  }, 8000);


  // --- 7. Interactive Testimonial Carousel Stars Glow ---
  // Apply visual enhancements when hovering over user reviews
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const stars = card.querySelectorAll('.star-icon');
      stars.forEach((star, index) => {
        setTimeout(() => {
          star.style.transform = 'scale(1.25) rotate(5deg)';
          star.style.color = '#C77D8A';
        }, index * 40);
      });
    });

    card.addEventListener('mouseleave', () => {
      const stars = card.querySelectorAll('.star-icon');
      stars.forEach(star => {
        star.style.transform = '';
        star.style.color = '';
      });
    });
  });

});
