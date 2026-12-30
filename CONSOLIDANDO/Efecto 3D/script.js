const escena = document.getElementById('escena');
// 1. Seleccionamos ÚNICAMENTE la imagen que queremos mover
const tarjeta = document.querySelector('.capa-flotante');

escena.addEventListener('mousemove', (e) => {
  const rect = escena.getBoundingClientRect();

  // Calculamos el centro del contenedor
  const centroX = rect.left + rect.width / 2;
  const centroY = rect.top + rect.height / 2;

  // Obtener posición del ratón relativa al centro (-1 a 1)
  const x = (e.clientX - centroX) / (rect.width / 2);
  const y = (e.clientY - centroY) / (rect.height / 2);

  // A. Cuántos píxeles se desplazará en X e Y
  const maxDesplazamiento = 25; // Se moverá máximo 25px en cualquier dirección
  const moveX = x * maxDesplazamiento;
  const moveY = y * maxDesplazamiento;

  // B. Cuántos grados se inclinará en 3D
  const maxRotacion = 15; 
  const rotacionX = -y * maxRotacion;
  const rotacionY = x * maxRotacion;

  // 2. Aplicamos el efecto SOLAMENTE a la tarjeta flotante
  tarjeta.style.transform = `translate3d(${moveX}px, ${moveY}px, 50px) rotateX(${rotacionX}deg) rotateY(${rotacionY}deg)`;
});

// 3. Al salir el ratón, devolvemos SOLO la tarjeta a su posición inicial
escena.addEventListener('mouseleave', () => {
  tarjeta.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
});