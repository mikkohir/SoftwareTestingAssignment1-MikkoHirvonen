import { divide } from '../src/calculator.js';

describe('divide', () => {
    it('divides two positive numbers', () => {
        expect(divide(2, 2)).toBe(1);
    });

    it('throws when trying to divide by zero', () => {
        expect(() => divide(2, 0)).toThrow('Division by zero is not allowed');
    });

    it('throws when inputs are not numbers', () => {
        expect(() => divide('2', 3)).toThrow('Both arguments must be numbers');
    });

    it('throws when inputs are NaN', () => {
        expect(() => divide(Math.sqrt(-1), 3)).toThrow('Arguments cannot be NaN');
    }); 

    it('throws when an input is missing', () => {
        expect(() => divide(3)).toThrow('Both arguments must be numbers');
    });
});

