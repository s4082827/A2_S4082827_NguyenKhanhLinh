window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const boxes = document.querySelectorAll('.loader-box');
  let current = 0;

  // Show first box
  boxes[current].style.display = 'block';

  // Cycle through boxes every 100ms
  const interval = setInterval(() => {
    boxes[current].style.display = 'none';
    current = (current + 1) % boxes.length;
    boxes[current].style.display = 'block';
  }, 200);

  // After 2 seconds, swipe up and stop cycling
  setTimeout(() => {
    clearInterval(interval);
    preloader.classList.add('swipe-up');

    preloader.addEventListener('animationend', () => {
      preloader.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  }, 1000); // Adjust total preloader duration here
});

// SUBCHAPTER BUTTONS
document.addEventListener('DOMContentLoaded', function() {
    const subChapterItems = document.querySelectorAll('.sub-chapters li');
    subChapterItems.forEach(function(item) {
        item.addEventListener('click', function(event) {
            const link = this.querySelector('a');
            if (link && event.target !== link) {
                event.preventDefault();
                if (link.href) {
                    window.location.href = link.href;
                }
            }
        });
        item.classList.add('clickable');
    });
});
// CONTACT SCROLLSPY
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector("#footer");
  const contactLink = document.querySelector('nav a[href="#footer"]');

  // Watch when footer enters viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        contactLink.classList.add("scrollspy-active");
      } else {
        contactLink.classList.remove("scrollspy-active");
      }
    });
  }, { threshold: 0.3 }); 

  if (footer) {
    observer.observe(footer);
  }

  // Also add highlight when clicked
  contactLink.addEventListener("click", () => {
    contactLink.classList.add("scrollspy-active");
  });
});

// PLANE ANIMATIONS - Scroll-based control
document.addEventListener("DOMContentLoaded", () => {
  const planes = document.querySelectorAll('.plane');
  
  if (planes.length > 0) {
    console.log('Found', planes.length, 'planes'); // Debug
    
    // Function to control plane animation based on scroll
    function controlPlaneAnimations() {
      const scrollY = window.scrollY;
      
      planes.forEach((plane, index) => {
        const isFirstPlane = index === 0; // First plane (plane.png)
        const isSecondPlane = index === 1; // Second plane (plane2.png)
        
        if (isFirstPlane) {
          // Diagonal flight for plane.png at 45 degrees
          const startScroll = 200;
          const endScroll = 1000;
          
          if (scrollY >= startScroll && scrollY <= endScroll) {
            plane.style.display = 'block';
            const progress = (scrollY - startScroll) / (endScroll - startScroll);
            
            // Move diagonally down and right (45 degrees)
            const moveDistance = 500;
            const translateX = progress * moveDistance;
            const translateY = progress * moveDistance;
            
            plane.style.transform = `translate(${translateX}px, ${translateY}px) rotate(45deg)`;
            plane.style.opacity = Math.max(0.3, 1 - progress * 0.7);
          } else {
            plane.style.display = 'none';
          }
        }
        
        if (isSecondPlane) {
          // Horizontal flight for plane2.png (left to right)
          const startScroll = 400;
          const endScroll = 1200;
          
          if (scrollY >= startScroll && scrollY <= endScroll) {
            plane.style.display = 'block';
            const progress = (scrollY - startScroll) / (endScroll - startScroll);
            
            // Move horizontally from left to right
            const startX = -60;
            const endX = window.innerWidth + 60;
            const translateX = startX + (progress * (endX - startX));
            
            plane.style.transform = `translateX(${translateX}px)`;
            plane.style.opacity = Math.max(0.3, 1 - progress * 0.6);
          } else {
            plane.style.display = 'none';
          }
        }
      });
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', controlPlaneAnimations);
    
    // Initial call
    controlPlaneAnimations();
  }
});