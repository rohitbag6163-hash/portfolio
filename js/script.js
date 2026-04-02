const sections = document.querySelectorAll('section[id]._section-padding-y');
const navLinks = document.querySelectorAll('.nav-active-target a');
const navLinksSideBar = document.querySelectorAll('.nav-active-target-sidebar a');
// console.log(sections)
// console.log(navLinks)

const observerOptions = {
  root: null, // observe against the viewport
  rootMargin: '-50% 0px -50% 0px',
  threshold: 0 // trigger when 50% of the section is visible
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove 'active' class from all links
      navLinks.forEach(link => link.classList.remove('active-link'));
      navLinksSideBar.forEach(link => link.classList.remove('active-link'));

      // Add 'active' class to the corresponding link
      const correspondingLink = document.querySelector(`.nav-active-target a[href*="#${entry.target.id}"]`);
      const correspondingLinkSideBar = document.querySelector(`.nav-active-target-sidebar a[href*="#${entry.target.id}"]`);
    //   console.log(correspondingLink)
      if (correspondingLink || correspondingLinkSideBar) {
        correspondingLink.classList.add('active-link');
        correspondingLinkSideBar.classList.add('active-link');
      }
    }
  });
}, observerOptions);

// Observe each section
sections.forEach(section => {
  observer.observe(section);
});


AOS.init({
  duration: 1000, // Global duration set to 1000ms
  once:true
});
