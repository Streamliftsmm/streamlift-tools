import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { Streamlift } from '../clients/streamlift.mjs';

const url = 'http://127.0.0.1:8765', link = 'https://example.com/a?b=1&c=2';
const c = new Streamlift('test', { url });
assert.equal((await c.services())[0].service, 1);
assert.equal((await c.add({ service: 1, link, quantity: 100 })).order, 23501);
assert.equal((await c.add({ service: 1, link, comments: ['one', 'two'] })).order, 23501);
assert.equal((await c.status(1)).status, 'Partial');
assert.ok((await c.statuses([1, 10]))['10'].error);
assert.equal((await c.refill(1)).refill, 1);
assert.equal((await c.refillStatus(1)).status, 'Completed');
assert.equal((await c.cancel([9, 10]))[0].cancel, 2);
assert.equal((await c.balance()).currency, 'USD');
await assert.rejects(new Streamlift('wrong', { url }).balance(), /Invalid API key/);
console.log('JavaScript client OK');

const calc = createRequire(import.meta.url)('../web/calc.js');
const e = calc.engagement({ followers: 10000, likes: 350, comments: 25, shares: 15, saves: 10, views: 8000 });
assert.equal(e.byFollowers, 4);
assert.equal(e.byViews, 5);
assert.equal(calc.engagement({ followers: 0 }).byFollowers, null);
const p = calc.profit({ cost: 0.9, price: 1.5, quantity: 1000, orders: 200, feePct: 5, fixed: 30 });
for (const [got, want] of [[p.revenue, 300], [p.serviceCost, 180], [p.fees, 15], [p.net, 75], [p.margin, 25]]) assert.ok(Math.abs(got - want) < 1e-9);
assert.equal(p.breakEven, 58); // 30 / 0.525 = 57.14
assert.equal(calc.profit({ cost: 2, price: 1, quantity: 1000, orders: 1 }).breakEven, null);
assert.equal(calc.profit({ cost: -1, price: 1, quantity: 1, orders: 1 }), null);
console.log('Calculators OK');
