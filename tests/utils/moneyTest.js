import {formatCurrency} from '../../scripts/utils/money.js';
describe('test suite: formatCurrency', () => {
  it('converts cent into dollars', () => {
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('converts 0 cent into dollars', () => {
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('works with decimal values', () => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });

  it('works with cents conversion', () => {
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });

  it('works with negative number', () => {
    expect(formatCurrency(-8.6)).toEqual('-0.09');
  });
});
