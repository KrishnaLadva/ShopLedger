'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../lib/orders');
const ledger = require('../lib/ledger');

test('Order dates sort and filter chronologically; numeric settlements update balances and invalid amounts are rejected', () => {
  const db = {
    orders: [
      { id: 1001, date: '28/12/2021' },
      { id: 1002, date: '05/01/2022' },
      { id: 1003, date: '14/01/2022' }
    ],
    customers: [{
      id: 1,
      name: 'Meera Joshi',
      openingBalance: 450,
      totalBilled: 1982.01,
      totalSettled: 1200,
      creditLimit: 5000
    }],
    settlements: [],
    nextSettlementId: 505
  };

  assert.deepEqual(orders.list(db, {}).map(order => order.id), [1003, 1002, 1001]);
  assert.deepEqual(orders.list(db, { from: '2022-01-01', to: '2022-01-31' }).map(order => order.id), [1003, 1002]);

  const settlement = ledger.recordSettlement(db, 1, '500');
  assert.equal(settlement.ok, true);
  assert.equal(settlement.settlement.amount, 500);
  assert.equal(typeof db.customers[0].totalSettled, 'number');
  assert.equal(db.customers[0].balance, 732.01);

  const previousBalance = db.customers[0].balance;
  const invalid = ledger.recordSettlement(db, 1, 'not-a-number');
  assert.equal(invalid.ok, false);
  assert.equal(db.customers[0].balance, previousBalance);
});
