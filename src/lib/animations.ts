import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Animation configurations
export const ANIMATION_CONFIG = {
  duration: 0.8,
  ease: 'power2.out',
  stagger: 0.1,
  delay: 0.2,
};

// Page entrance animations
export const pageEntranceAnimations = {
  // Hero section animations
  hero: () => {
    const tl = gsap.timeline();
    
    tl.from('.hero-title', {
      y: 100,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    })
    .from('.hero-subtitle', {
      y: 50,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    }, '-=0.4')
    .from('.hero-cta', {
      y: 30,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    }, '-=0.3')
    .from('.hero-image', {
      scale: 0.8,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration + 0.2,
      ease: 'power3.out',
    }, '-=0.6');
    
    return tl;
  },

  // Card grid animations
  cardGrid: () => {
    // Set all card items to be visible by default before animation
    gsap.set('.card-item', { opacity: 1, y: 0 });
    
    // Then apply the animation
    gsap.from('.card-item', {
      y: 60,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
      stagger: ANIMATION_CONFIG.stagger,
      scrollTrigger: {
        trigger: '.card-grid',
        start: 'top 95%', // Increased trigger point to start earlier
        end: 'bottom 20%',
        toggleActions: 'play none none none', // Changed to not reverse on scroll up
        once: false, // Allow animation to play each time element enters viewport
      },
    });
  },

  // Text animations
  textReveal: () => {
    // Set text elements to be visible by default before animation
    gsap.set('.text-reveal', { opacity: 1, y: 0 });
    
    gsap.from('.text-reveal', {
      y: 50,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.text-reveal',
        start: 'top 95%', // Increased trigger point to start earlier
        toggleActions: 'play none none none', // Changed to not reverse on scroll up
        once: false, // Allow animation to play each time element enters viewport
      },
    });
  },

  // Image animations
  imageReveal: () => {
    // Set image elements to be visible by default before animation
    gsap.set('.image-reveal', { opacity: 1, scale: 1 });
    
    gsap.from('.image-reveal', {
      scale: 0.8,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration + 0.2,
      ease: 'power3.out',
      stagger: ANIMATION_CONFIG.stagger,
      scrollTrigger: {
        trigger: '.image-reveal',
        start: 'top 95%', // Increased trigger point to start earlier
        toggleActions: 'play none none none', // Changed to not reverse on scroll up
        once: false, // Allow animation to play each time element enters viewport
      },
    });
  },

  // Button animations
  buttonReveal: () => {
    // Set button elements to be visible by default before animation
    gsap.set('.button-reveal', { opacity: 1, y: 0 });
    
    gsap.from('.button-reveal', {
      y: 30,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.button-reveal',
        start: 'top 95%', // Increased trigger point to start earlier
        toggleActions: 'play none none none', // Changed to not reverse on scroll up
        once: false, // Allow animation to play each time element enters viewport
      },
    });
  },

  // Stats counter animation
  statsCounter: () => {
    gsap.from('.stat-number', {
      textContent: 0,
      duration: 2,
      ease: 'power2.out',
      snap: { textContent: 1 },
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 95%', // Increased trigger point to start earlier
        toggleActions: 'play none none none', // Changed to not reverse on scroll up
        once: false, // Allow animation to play each time element enters viewport
      },
    });
  },

  // Blog post animations
  blogPost: () => {
    const tl = gsap.timeline();
    
    tl.from('.blog-hero-image', {
      scale: 1.1,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration + 0.3,
      ease: 'power3.out',
    })
    .from('.blog-title', {
      y: 50,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    }, '-=0.4')
    .from('.blog-meta', {
      y: 30,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    }, '-=0.3')
    .from('.blog-content', {
      y: 40,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    }, '-=0.2');
    
    return tl;
  },

  // Project page animations
  projectPage: () => {
    const tl = gsap.timeline();
    
    tl.from('.project-hero-image', {
      scale: 1.1,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration + 0.3,
      ease: 'power3.out',
    })
    .from('.project-title', {
      y: 50,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    }, '-=0.4')
    .from('.project-meta', {
      y: 30,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease
    }, '-=0.3')
    .from('.project-content', {
      y: 40,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease
    }, '-=0.2')
    .from('.project-sidebar', {
      x: 50,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease
    }, '-=0.6');
    
    return tl;
  },

  // Contact form animations
  contactForm: () => {
    gsap.from('.form-field', {
      x: -50,
      opacity: 0,
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 95%', // Increased trigger point to start earlier
        toggleActions: 'play none none none', // Changed to not reverse on scroll up
        once: false, // Allow animation to play each time element enters viewport
      },
    });
  },
};

// Hover animations
export const hoverAnimations = {
  // Card hover effect
  cardHover: (element: HTMLElement) => {
    gsap.to(element, {
      y: -10,
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out',
    });
  },

  cardHoverOut: (element: HTMLElement) => {
    gsap.to(element, {
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: 'power2.out',
    });
  },

  // Button hover effect
  buttonHover: (element: HTMLElement) => {
    gsap.to(element, {
      scale: 1.05,
      duration: 0.2,
      ease: 'power2.out',
    });
  },

  buttonHoverOut: (element: HTMLElement) => {
    gsap.to(element, {
      scale: 1,
      duration: 0.2,
      ease: 'power2.out',
    });
  },

  // Image hover effect
  imageHover: (element: HTMLElement) => {
    gsap.to(element, {
      scale: 1.1,
      duration: 0.4,
      ease: 'power2.out',
    });
  },

  imageHoverOut: (element: HTMLElement) => {
    gsap.to(element, {
      scale: 1,
      duration: 0.4,
      ease: 'power2.out',
    });
  },
};

// Page transition animations
export const pageTransitions = {
  // Page enter animation
  pageEnter: () => {
    return gsap.from('.page-content', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power2.out',
    });
  },

  // Page exit animation
  pageExit: () => {
    return gsap.to('.page-content', {
      opacity: 0,
      y: -30,
      duration: 0.4,
      ease: 'power2.in',
    });
  },
};

// Utility functions
export const animationUtils = {
  // Add hover listeners to elements
  addHoverListeners: (selector: string, hoverIn: Function, hoverOut: Function) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element) => {
      element.addEventListener('mouseenter', () => hoverIn(element as HTMLElement));
      element.addEventListener('mouseleave', () => hoverOut(element as HTMLElement));
    });
  },

  // Animate elements on scroll
  animateOnScroll: (selector: string, animation: any) => {
    gsap.from(selector, {
      ...animation,
      scrollTrigger: {
        trigger: selector,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });
  },

  // Parallax effect
  parallax: (selector: string, speed: number = 0.5) => {
    gsap.to(selector, {
      yPercent: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: selector,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  },

  // Stagger animation
  stagger: (selector: string, animation: any, stagger: number = 0.1) => {
    gsap.from(selector, {
      ...animation,
      stagger,
    });
  },
};

// Initialize animations for a page
export const initializePageAnimations = (pageType: string) => {
  // Make sure GSAP plugins are registered
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  
  // Clear any existing ScrollTriggers
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  ScrollTrigger.refresh();

  // Immediately set all card items to be visible by default
  // This ensures cards are visible even if animations fail to trigger
  gsap.set('.card-item', { opacity: 1, y: 0, clearProps: 'visibility' });
  gsap.set('.text-reveal', { opacity: 1, y: 0, clearProps: 'visibility' });
  gsap.set('.image-reveal', { opacity: 1, scale: 1, clearProps: 'visibility' });
  gsap.set('.button-reveal', { opacity: 1, y: 0, clearProps: 'visibility' });

  // Add a small delay to ensure DOM is fully rendered
  setTimeout(() => {
    // Page-specific animations
    switch (pageType) {
      case 'home':
        pageEntranceAnimations.hero();
        pageEntranceAnimations.cardGrid();
        pageEntranceAnimations.textReveal();
        pageEntranceAnimations.imageReveal();
        pageEntranceAnimations.buttonReveal();
        pageEntranceAnimations.statsCounter();
        break;
      
      case 'blog':
        pageEntranceAnimations.cardGrid();
        pageEntranceAnimations.textReveal();
        break;
      
      case 'blogPost':
        pageEntranceAnimations.blogPost();
        pageEntranceAnimations.textReveal();
        break;
      
      case 'projectPage':
        pageEntranceAnimations.projectPage();
        pageEntranceAnimations.textReveal();
        pageEntranceAnimations.imageReveal();
        break;
      
      case 'contact':
        pageEntranceAnimations.contactForm();
        pageEntranceAnimations.textReveal();
        break;
      
      case 'portfolio':
        pageEntranceAnimations.cardGrid();
        pageEntranceAnimations.imageReveal();
        break;
      
      case 'about':
        pageEntranceAnimations.textReveal();
        pageEntranceAnimations.imageReveal();
        break;
      
      case 'services':
        pageEntranceAnimations.cardGrid();
        pageEntranceAnimations.textReveal();
        break;
    }
    
    // Force ScrollTrigger refresh after animations are set up
    ScrollTrigger.refresh();
  }, 100); // Small delay to ensure DOM is ready

  // Add hover animations
  animationUtils.addHoverListeners(
    '.card-item',
    hoverAnimations.cardHover,
    hoverAnimations.cardHoverOut
  );
  
  animationUtils.addHoverListeners(
    '.btn, .button',
    hoverAnimations.buttonHover,
    hoverAnimations.buttonHoverOut
  );
  
  animationUtils.addHoverListeners(
    '.image-hover',
    hoverAnimations.imageHover,
    hoverAnimations.imageHoverOut
  );
};

// Cleanup animations
export const cleanupAnimations = () => {
  // Kill all ScrollTrigger instances
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  ScrollTrigger.killAll();
  
  // Kill all GSAP animations
  gsap.killTweensOf('*');
  
  // Clear any inline styles added by GSAP
  const elements = document.querySelectorAll('.card-item, .text-reveal, .image-reveal, .button-reveal');
  elements.forEach(el => {
    // Reset opacity and transform styles, but ensure elements remain visible
    (el as HTMLElement).style.opacity = '1';
    (el as HTMLElement).style.transform = 'none';
    (el as HTMLElement).style.visibility = 'visible';
  });
  
  // Immediately set all elements to be visible again after cleanup
  gsap.set('.card-item', { opacity: 1, y: 0, clearProps: 'visibility' });
  gsap.set('.text-reveal', { opacity: 1, y: 0, clearProps: 'visibility' });
  gsap.set('.image-reveal', { opacity: 1, scale: 1, clearProps: 'visibility' });
  gsap.set('.button-reveal', { opacity: 1, y: 0, clearProps: 'visibility' });
};