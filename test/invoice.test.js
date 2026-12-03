'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function line(name, price, qty, hsn, gstRate) {
  return { name, sku: name.toUpperCase().replace(/\s+/g, '-'), price, qty, hsn, gstRate };
}

function compare(order) {
  return {
    invoice: invoice.computeInvoiceFigures(order),
    checkout: pricing.computeTotals(order.items, order.coupon)
  };
}

test('CURRENT BEHAVIOUR: #1001-style 18% tea and 5% dal order without coupon follows HSN slabs', () => {
  const order = {
    id: 1001,
    coupon: '',
    items: [
      line('Packaged tea', 140, 2, '0902', undefined),
      line('Dal', 165, 2, '0713', undefined)
    ]
  };
  const { invoice: actual, checkout } = compare(order);

  assert.deepEqual({ subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total }, {
    subtotal: 610, discount: 0, tax: 66.9, cgst: 33.45, sgst: 33.45, total: 676.9
  });
  assert.deepEqual(actual.rows.map(({ gstPercent, lineTax }) => ({ gstPercent, lineTax })), [
    { gstPercent: 18, lineTax: 50.4 },
    { gstPercent: 5, lineTax: 16.5 }
  ]);
  assert.deepEqual({ tax: checkout.tax, total: checkout.total }, { tax: 66.9, total: 676.9 });
});

test('CURRENT BEHAVIOUR: #1002-style SAVE10 invoice follows checkout tax and discount rules', () => {
  const order = {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      line('Rice', 640, 1, '1006', undefined),
      line('Sunflower oil', 190, 2, '1512', undefined)
    ]
  };
  const { invoice: actual, checkout } = compare(order);

  assert.deepEqual({ subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total }, {
    subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9
  });
  assert.deepEqual(actual.rows.map(({ gstPercent, lineTax }) => ({ gstPercent, lineTax })), [
    { gstPercent: 5, lineTax: 28.8 },
    { gstPercent: 5, lineTax: 17.1 }
  ]);
  assert.deepEqual({ discount: checkout.discount, tax: checkout.tax, total: checkout.total }, {
    discount: 102, tax: 45.9, total: 963.9
  });
});

test('CURRENT BEHAVIOUR: #1004-style SAVE10 invoice respects checkout cap and HSN slab', () => {
  const order = {
    id: 1004,
    coupon: 'SAVE10',
    items: [line('Groundnut oil', 1120, 2, '1508', undefined)]
  };
  const { invoice: actual, checkout } = compare(order);

  assert.deepEqual({ subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total }, {
    subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5
  });
  assert.deepEqual(actual.rows.map(({ gstPercent, lineTax }) => ({ gstPercent, lineTax })), [
    { gstPercent: 5, lineTax: 104.5 }
  ]);
  assert.deepEqual({ discount: checkout.discount, tax: checkout.tax, total: checkout.total }, {
    discount: 150, tax: 104.5, total: 2194.5
  });
});

test('CURRENT BEHAVIOUR: #1008-style all-18% order without coupon matches on totals', () => {
  const order = {
    id: 1008,
    coupon: '',
    items: [
      line('Packaged tea', 140, 1, '0902', undefined),
      line('Sherbet concentrate', 180, 2, '2106', undefined)
    ]
  };
  const { invoice: actual, checkout } = compare(order);

  assert.deepEqual({ subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total }, {
    subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590
  });
  assert.deepEqual(actual.rows.map(({ gstPercent, lineTax }) => ({ gstPercent, lineTax })), [
    { gstPercent: 18, lineTax: 25.2 },
    { gstPercent: 18, lineTax: 64.8 }
  ]);
  assert.deepEqual({ tax: checkout.tax, total: checkout.total }, { tax: 90, total: 590 });
});



test('Invoice figures match checkout for HSN slab and capped coupon', () => {
  const order = {
    id: 1004,
    coupon: 'SAVE10',
    items: [line('Groundnut oil', 1120, 2, '1508', undefined)]
  };
  const { invoice: actual, checkout } = compare(order);

  assert.deepEqual({ subtotal: actual.subtotal, discount: actual.discount, tax: actual.tax, cgst: actual.cgst, sgst: actual.sgst, total: actual.total }, {
    subtotal: checkout.subtotal,
    discount: checkout.discount,
    tax: checkout.tax,
    cgst: checkout.cgst,
    sgst: checkout.sgst,
    total: checkout.total
  });
  assert.deepEqual(actual.rows.map(({ gstPercent, lineTax }) => ({ gstPercent, lineTax })), [
    { gstPercent: 5, lineTax: 104.5 }
  ]);
});



