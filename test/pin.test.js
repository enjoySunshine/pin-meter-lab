const test = require('node:test');
const assert = require('node:assert');
const { toMercator, toWgs84 } = require('../index.js');
test('a pin keeps its name and a third number', () => {
  const pin = { type:'Feature', properties:{name:'lamp'}, geometry:{ type:'Point', coordinates:[10, 20, 4] } };
  const out = toMercator(pin);
  assert.strictEqual(out.properties.name, 'lamp');
  assert.strictEqual(out.geometry.coordinates[2], 4);
  assert.strictEqual(pin.geometry.coordinates[0], 10);
  const back = toWgs84(out.geometry.coordinates.slice(0, 2));
  assert.strictEqual(back.length, 2);
});
