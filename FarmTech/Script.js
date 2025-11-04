
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}
document.getElementById('searchIcon').addEventListener('click', function() {
  document.querySelector('.search-icon').classList.toggle('active');
});
