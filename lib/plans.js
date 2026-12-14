/** Monthly home plans, PKR, tax included. */
export const plans = [
  { id: '20', mbps: 20, price: 2900, badge: 'new' },
  { id: '30', mbps: 30, price: 3499, badge: null },
  { id: '40', mbps: 40, price: 4999, badge: null },
  { id: '50', mbps: 50, price: 5999, badge: null },
  { id: '100', mbps: 100, price: 9449, badge: null },
  { id: '300', mbps: 300, price: 25999, badge: null },
];

export function formatPkr(amount) {
  return `Rs. ${new Intl.NumberFormat('en-PK').format(amount)}`;
}
