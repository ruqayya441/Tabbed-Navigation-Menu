document.addEventListener('DOMContentLoaded', () => {
  const tabLinks = document.querySelectorAll('.tab-link');
  const tabContents = document.querySelectorAll('.tab-content');

  tabLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Agar click kia hua tab pehle se active ho toh kuch mat karo
      if (link.classList.contains('active')) return;

      const targetTabId = link.getAttribute('data-tab');

      // 1. Remove active states flags from elements
      tabLinks.forEach(item => item.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));

      // 2. Add active states flags to targeted click selection elements
      link.classList.add('active');
      
      const activeContent = document.getElementById(targetTabId);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });
});