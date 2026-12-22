// Sin servidor no hay envío: el formulario abre el correo del visitante con el mensaje ya escrito.
document.querySelectorAll('form.wpcf7-form').forEach(function (form) {
  var out = form.querySelector('.wpcf7-response-output');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var campo = function (n) {
      var el = form.elements[n], v = el.value.trim();
      return v === el.defaultValue.trim() ? '' : v; // los textos de ejemplo no cuentan
    };
    var nombre = campo('your-name'), email = campo('your-email'), tel = campo('tel-500'), msg = campo('your-message');
    var error = !nombre || !tel || !/^\S+@\S+\.\S+$/.test(email) ? 'Revisa los campos: nombre, correo electrónico y teléfono son obligatorios.'
      : !form.elements['acceptance-918'].checked ? 'Debes aceptar las políticas de privacidad.' : '';
    form.classList.remove('init', 'invalid', 'sent');
    form.classList.add(error ? 'invalid' : 'sent');
    out.removeAttribute('aria-hidden');
    out.textContent = error || 'Se ha abierto tu programa de correo con el mensaje preparado: pulsa Enviar allí. Si no se abre, escribe a info@jglingenieria.es.';
    if (error) return;
    location.href = 'mailto:info@jglingenieria.es?subject=' + encodeURIComponent('Contacto web: ' + nombre) +
      '&body=' + encodeURIComponent('Nombre: ' + nombre + '\nCorreo: ' + email + '\nTeléfono: ' + tel + '\n\n' + msg);
  });
});
