import { ValueObject } from '@server/kernel';

interface MoneyProps {
  amount: number;
  currency: 'VND' | 'USD';
}

export class Money extends ValueObject<MoneyProps> {
  private constructor(props: MoneyProps) {
    super(props);
  }

  static create(amount: number, currency: 'VND' | 'USD' = 'VND'): Money {
    if (amount <= 0) {
      throw new Error('Money amount must be greater than 0');
    }
    return new Money({ amount, currency });
  }

  get amount(): number {
    return this.props.amount;
  }

  get currency(): 'VND' | 'USD' {
    return this.props.currency;
  }

  multiply(quantity: number): Money {
    return Money.create(this.amount * quantity, this.currency);
  }
}
