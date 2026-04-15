document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // 1. HERO
  const heroTL = gsap.timeline();
  heroTL.fromTo("main > section:first-of-type h1",
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
  )
    .fromTo("main > section:first-of-type p",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.8"
    )
    .fromTo("main > section:first-of-type button",
      { opacity: 0, y: 5 },
      { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", stagger: 0.2 }, "-=0.6"
    )
    .fromTo("main > section:first-of-type a",
      { opacity: 0, y: 5 },
      { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", stagger: 0.2 }, "-=0.6"
    );


  // 2. SERVICES
  // Handle dynamically inserted cards via MutationObserver and ScrollTrigger
  const servicesGrid = document.getElementById("services");

  if (servicesGrid) {
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1 && node.classList.contains("service-card")) {
            gsap.fromTo(node,
              { opacity: 0, y: 40 },
              {
                opacity: 1, y: 0, duration: 0.4, ease: "power3.out",
                scrollTrigger: {
                  trigger: node,
                  start: "top 85%",
                  once: true
                }
              }
            );
          }
        });
      });
      ScrollTrigger.refresh();
    });
    observer.observe(servicesGrid, { childList: true });
  }

  // 3. ABOUT
  const aboutImg = document.querySelector("#about img");
  if (aboutImg) {
    gsap.fromTo(aboutImg,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: "#about", start: "top 75%", once: true }
      }
    );
  }

  gsap.fromTo(["#about h2", "#about p", "#about .mt-12"],
    { opacity: 0, y: 30 },
    {
      opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: "#about", start: "top 75%", once: true }
    }
  );

  // 4. SPACE / ENVIRONMENT

  const envGridItems = document.querySelectorAll("#environment .grid > div");
  if (envGridItems.length > 0) {
    gsap.fromTo(envGridItems,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: "power3.out",
        scrollTrigger: {
          trigger: "#environment .grid",
          start: "top 80%",
          once: true
        }
      }
    );
  }

  // 5. CTA
  const ctaSection = document.querySelector("main > section:last-child > div");
  if (ctaSection) {
    gsap.fromTo(ctaSection,
      { opacity: 0, scale: 0.97 },
      {
        opacity: 1, scale: 1, duration: 1.2, ease: "power2.out",
        scrollTrigger: {
          trigger: ctaSection,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // 6. FOOTER
  gsap.fromTo("footer",
    { opacity: 0 },
    {
      opacity: 1, duration: 1.5, ease: "power2.out",
      scrollTrigger: {
        trigger: "footer",
        start: "top 95%",
        once: true
      }
    }
  );

});


// ANIMATION NAVLINKS

const sections = document.querySelectorAll('section[id]')
const navlinks = document.querySelectorAll('.nav-link')
const navlinksMobile = document.querySelectorAll('.mobile-nav-link')

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting || entry.target.id === 'hero') {
      navlinks.forEach(link => {
        link.classList.remove('text-orange-800')
        link.classList.remove('after:w-full')
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('text-orange-800')
          link.classList.add('after:w-full')
        }
      })

      navlinksMobile.forEach(link => {
        link.classList.remove('text-orange-800')

        if (link.getAttribute('href') === "#" + entry.target.id) {
          link.classList.add('text-orange-800')
        }
      })
    }
  })
}, { threshold: 0.5 })


sections.forEach(section => observer.observe(section))
