document.getElementById('enviarWhatsapp').addEventListener('click', function() {
    // Obtener los valores del formulario
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const telefono = document.getElementById('telefono').value;
    const mensaje = document.getElementById('mensaje').value;
  
    // Crear el mensaje para WhatsApp
    const mensajeWhatsApp = `*Nombre:* ${nombre}\n*Correo:* ${correo}\n*Teléfono:* ${telefono}\n*Mensaje:* ${mensaje}`;
  
    // Crear el enlace de WhatsApp
    const telefonoWhatsApp = "59176959523"; // Asegúrate de poner el número de teléfono correcto (con código de país)
    const enlaceWhatsApp = `https://wa.me/${telefonoWhatsApp}?text=${encodeURIComponent(mensajeWhatsApp)}`;
  
    // Abrir el enlace en una nueva ventana
    window.open(enlaceWhatsApp, '_blank');
  });