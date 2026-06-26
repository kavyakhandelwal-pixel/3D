import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations(quantumCoreGroup, camera) {
  if (!quantumCoreGroup) return;

  // Cache individual components for animation
  const innerMesh = quantumCoreGroup.userData.inner;
  const outerMesh = quantumCoreGroup.userData.outer;

  // --- 1. THREE.JS 3D OBJECT SCROLL-LINKED ANIMATION ---
  // Create a master timeline linked to scrolling down the entire page
  const tl3d = gsap.timeline({
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2, // Smooth scrub effect
    }
  });

  // Section 1 -> Section 2 (Home -> Events)
  // Shift core to the left, scale up, speed up rotation
  tl3d.to(quantumCoreGroup.position, {
    x: -2.8,
    y: 0.2,
    z: -1,
    duration: 1
  }, 0)
  .to(quantumCoreGroup.scale, {
    x: 1.15,
    y: 1.15,
    z: 1.15,
    duration: 1
  }, 0)
  .to(outerMesh.scale, {
    x: 1.25,
    y: 1.25,
    z: 1.25,
    duration: 1
  }, 0);

  // Section 2 -> Section 3 (Events -> Workshops)
  // Move core to the right side, tilt camera, expand outer cage wireframe
  tl3d.to(quantumCoreGroup.position, {
    x: 2.6,
    y: -0.4,
    z: -0.5,
    duration: 1
  }, 1)
  .to(quantumCoreGroup.scale, {
    x: 1.0,
    y: 1.0,
    z: 1.0,
    duration: 1
  }, 1)
  .to(outerMesh.scale, {
    x: 1.6,
    y: 1.6,
    z: 1.6,
    duration: 1
  }, 1)
  .to(innerMesh.material, {
    emissiveIntensity: 1.5,
    duration: 1
  }, 1);

  // Section 3 -> Section 4 (Workshops -> Megashow)
  // Core shifts to center, zoom camera closer, make it massive (Show highlight)
  tl3d.to(quantumCoreGroup.position, {
    x: 0,
    y: 0.5,
    z: 0.5,
    duration: 1
  }, 2)
  .to(quantumCoreGroup.scale, {
    x: 1.45,
    y: 1.45,
    z: 1.45,
    duration: 1
  }, 2)
  .to(outerMesh.scale, {
    x: 1.1,
    y: 1.1,
    z: 1.1,
    duration: 2
  }, 2)
  .to(camera.position, {
    z: 7.0,
    duration: 1
  }, 2);

  // Section 4 -> Section 5 (Megashow -> Registration)
  // Move core to the right to leave space for the registration form, speed up spin
  tl3d.to(quantumCoreGroup.position, {
    x: 2.8,
    y: 0.2,
    z: -1,
    duration: 1
  }, 3)
  .to(quantumCoreGroup.scale, {
    x: 0.9,
    y: 0.9,
    z: 0.9,
    duration: 1
  }, 3)
  .to(camera.position, {
    z: 8.0,
    duration: 1
  }, 3)
  .to(innerMesh.material.color, {
    r: 0.74, // Transition inner core color to purple (#bd93f9)
    g: 0.57,
    b: 0.97,
    duration: 1
  }, 3);


  // --- 2. HTML CONTENT VIEWS ENTRANCE TRANSITIONS ---
  // Reveal section headings as they enter the screen
  const sections = document.querySelectorAll('.content-section');
  sections.forEach((section) => {
    const header = section.querySelector('.section-header');
    if (header) {
      gsap.fromTo(header, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
  });

  // Staggered reveal for Events cards
  gsap.fromTo('.event-card', 
    { opacity: 0, y: 60, scale: 0.95 },
    { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      duration: 0.6,
      stagger: 0.15,
      scrollTrigger: {
        trigger: '#events',
        start: 'top 60%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // Staggered reveal for Workshops layout
  gsap.fromTo('.workshop-featured, .workshop-item', 
    { opacity: 0, x: -30 },
    { 
      opacity: 1, 
      x: 0, 
      duration: 0.7, 
      stagger: 0.15,
      scrollTrigger: {
        trigger: '#workshops',
        start: 'top 60%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // Reveal Megashow countdown and text
  gsap.fromTo('.megashow-banner', 
    { opacity: 0, scale: 0.9 },
    { 
      opacity: 1, 
      scale: 1, 
      duration: 0.9,
      ease: 'back.out(1.2)',
      scrollTrigger: {
        trigger: '#megashow',
        start: 'top 60%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // Reveal Registration Box
  gsap.fromTo('.registration-form-panel', 
    { opacity: 0, y: 40 },
    { 
      opacity: 1, 
      y: 0, 
      duration: 0.8,
      scrollTrigger: {
        trigger: '#register',
        start: 'top 65%',
        toggleActions: 'play none none reverse'
      }
    }
  );
}
