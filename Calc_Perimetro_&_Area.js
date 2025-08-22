function calcularFigura() {
  const figura = prompt("Elija figura (triangulo, rectangulo, cuadrado, circulo):").toLowerCase();
  let resultado;
  
  switch(figura) {
    case 'triangulo':
      const baseTri = parseFloat(prompt("Ingrese base del triángulo:"));
      const alturaTri = parseFloat(prompt("Ingrese altura del triángulo:"));
      const lado1 = parseFloat(prompt("Ingrese lado 1:"));
      const lado2 = parseFloat(prompt("Ingrese lado 2:"));
      const perimetroTri = lado1 + lado2 + baseTri;
      const areaTri = (baseTri * alturaTri) / 2;
      resultado = `Perímetro: ${perimetroTri}, Área: ${areaTri}`;
      break;
      
    case 'rectangulo':
      const baseRec = parseFloat(prompt("Ingrese base del rectángulo:"));
      const alturaRec = parseFloat(prompt("Ingrese altura del rectángulo:"));
      const perimetroRec = 2 * (baseRec + alturaRec);
      const areaRec = baseRec * alturaRec;
      resultado = `Perímetro: ${perimetroRec}, Área: ${areaRec}`;
      break;
      
    case 'cuadrado':
      const lado = parseFloat(prompt("Ingrese lado del cuadrado:"));
      const perimetroCua = 4 * lado;
      const areaCua = lado * lado;
      resultado = `Perímetro: ${perimetroCua}, Área: ${areaCua}`;
      break;
      
    case 'circulo':
      const radio = parseFloat(prompt("Ingrese radio del círculo:"));
      const perimetroCir = 2 * Math.PI * radio;
      const areaCir = Math.PI * radio * radio;
      resultado = `Perímetro: ${perimetroCir.toFixed(2)}, Área: ${areaCir.toFixed(2)}`;
      break;
      
    default:
      resultado = "Figura no válida";
  }
  
  console.log(resultado);
}

// calcularFigura(); // Descomentar para ejecutar



