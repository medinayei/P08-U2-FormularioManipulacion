function calcularArea() {
  
  const inputLado = document.getElementById('lado');
  const resultado = document.getElementById('resultado');

  const lado = parseFloat(inputLado.value);

  if (isNaN(lado) || lado <= 0) {
    resultado.textContent = " Ingresa un número válido y positivo.";
    resultado.className = "mensaje-error";
  } else {
    
    const area = lado * lado;

    
    resultado.textContent = `El área del cuadrado es: ${area}`;
    resultado.className = "mensaje-correcto";
  }
}
