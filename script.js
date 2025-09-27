// Activar tooltips y popovers
document.addEventListener('DOMContentLoaded', function () {
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  tooltipTriggerList.map(t => new bootstrap.Tooltip(t))

  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
  popoverTriggerList.map(p => new bootstrap.Popover(p))
  
  // Velocidad del carousel
  const myCarousel = document.querySelector('#mainCarousel');
  const carousel = new bootstrap.Carousel(myCarousel, {
    interval: 2000, // velocidad en milisegundos
    ride: 'carousel'
  });

  // Manejo del formulario
  const form = document.getElementById('registroForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Gracias por registrarte, ' + document.getElementById('nombre').value + '!');
    const modal = bootstrap.Modal.getInstance(document.getElementById('registroModal'));
    modal.hide();
  });
});
