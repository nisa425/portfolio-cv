document.addEventListener('DOMContentLoaded', () => {
  const timelineItems = document.querySelectorAll('.timeline-item');

  timelineItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 300 * index);
  });
});
document.getElementById('downloadCV').addEventListener('click', function() {
  alert("CV Anda akan segera ditampilkan!");
  window.location.href = 'cv.html'; // arahkan ke file CV kamu
});
