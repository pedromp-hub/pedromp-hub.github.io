const { esPar } = require('../../js/ejercicio6.js');
describe('Ejercicio 06 esPar', () => {
  test('par/impar', () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(3)).toBe(false);
  });
});
