export function calcularMedia(nota1, nota2) {
    let n1 = parseFloat(nota1);
    let n2 = parseFloat(nota2);
  
    if (isNaN(n1) || isNaN(n2)) {
      throw new Error("Os valores devem ser números");
    }
  
    if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10) {
      throw new Error("As notas devem estar entre 0.0 e 10.0");
    }
    return parseFloat(((n1 + n2) / 2).toFixed(1));
  }
  
 export function determinarStatus(media) {
    if (media < 4.0) {
      return "Reprovado por média";
    } else if (media >= 4.0 && media < 6.0) {
      return "Aguardando a final";
    } else {
      return "Aprovado por média";
    }
  }

