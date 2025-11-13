const { calcularMedia, determinarStatus } = require("../calculos");


describe("Teste da função calcularMedia()", () => {
  test("deveria retornar o cálculo da média", () => {
    expect(calcularMedia(8.0, 9.0)).toBe(8.5);
    expect(calcularMedia(5.0, 4.5)).toBe(4.8);
    expect(calcularMedia(3.0, 2.5)).toBe(2.8);
    expect(() => calcularMedia(-1.0, 9.0)).toThrow(
      "As notas devem estar entre 0.0 e 10.0"
    );
    expect(() => calcularMedia(11.0, 9.0)).toThrow(
      "As notas devem estar entre 0.0 e 10.0"
    );
    expect(() => calcularMedia("a", 9.0)).toThrow(
      "Os valores devem ser números"
    );
    expect(() => calcularMedia(11.0, "b")).toThrow(
      "Os valores devem ser números"
    );
  });
});

describe("Teste da função determinarStatus", () => {
  test('deveria retornar "Reprovado por média" para médias menores que 4.0', () => {
    expect(determinarStatus(2.75)).toBe("Reprovado por média");
  });

  test('deveria retornar "Aguardando a final" para médias entre 4.0 e 6.0', () => {
    expect(determinarStatus(4.75)).toBe("Aguardando a final");
  });

  test('deveria retornar "Aprovado" para médias iguais ou maiores que 6.0', () => {
    expect(determinarStatus(8.5)).toBe("Aprovado por média");
  });
});
