const test = require('node:test');
const assert = require('node:assert');
const { leerDatos, tablaFrecuencia, medidas, datosEjemplo, aCSV } = require('../calculo.js');
const total = t => t.clases.reduce((s, c) => s + c.f, 0);

test('500 datos quedan todos en alguna clase', () => {
  const d = datosEjemplo(), t = tablaFrecuencia(d);
  assert.equal(d.length, 500); assert.equal(total(t), 500); assert.equal(t.clases.at(-1).F, 500);
});
test('los decimales no se pierden entre clases', () => {
  const d = Array.from({ length: 40 }, (_, i) => Number((1 + i * 0.37).toFixed(2)));
  assert.equal(total(tablaFrecuencia(d)), 40);
});
test('datos iguales dan una sola clase', () => {
  const t = tablaFrecuencia(Array(25).fill(7));
  assert.equal(t.clases.length, 1); assert.equal(total(t), 25);
});
test('acepta negativos', () => assert.equal(total(tablaFrecuencia(Array.from({ length: 30 }, (_, i) => i - 15))), 30));
test('medidas conocidas', () => {
  const m = medidas([2, 4, 4, 4, 5, 5, 7, 9]);
  assert.equal(m.media, 5); assert.equal(m.mediana, 4.5); assert.deepEqual(m.moda, [4]); assert.equal(m.desviacionPoblacional, 2);
  assert.deepEqual(medidas([1, 2, 3]).moda, []);
});
test('valida la entrada', () => {
  assert.throws(() => leerDatos('1 2 x'), /"x"/);
  assert.throws(() => leerDatos('1 2 3'), /mínimo/);
  assert.equal(leerDatos(Array(21).fill('1.5').join(', ')).length, 21);
});
test('CSV con una línea por clase', () => {
  const t = tablaFrecuencia(datosEjemplo());
  assert.equal(aCSV(t.clases).split('\r\n').length, t.clases.length + 1);
});
