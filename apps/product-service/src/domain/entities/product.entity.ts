import { AggregateRoot } from '@server/kernel';
import { Money } from '../value-objects/money.vo';
import { ProductCreatedEvent } from '../events/product-created.event';

interface ProductProps {
  name: string;
  description: string;
  price: Money;
  stock: number;
  categoryId: string;
}

export class Product extends AggregateRoot<string> {
  private props: ProductProps;

  private constructor(id: string, props: ProductProps) {
    super(id);
    this.props = props;
  }

  static create(id: string, props: ProductProps): Product {
    if (!props.name || props.name.trim() === '') {
      throw new Error('Product name is required');
    }
    const product = new Product(id, props);
    product.addDomainEvent(
      new ProductCreatedEvent(id, props.name, props.price.amount),
    );
    return product;
  }

  static fromPersistence(id: string, props: ProductProps): Product {
    return new Product(id, props);
  }

  decreaseStock(quantity: number): void {
    if (this.props.stock < quantity) {
      throw new Error('Not enough stock');
    }
    this.props.stock -= quantity;
  }

  get name(): string {
    return this.props.name;
  }
  get price(): Money {
    return this.props.price;
  }
  get description(): string {
    return this.props.description;
  }
  get stock(): number {
    return this.props.stock;
  }
  get categoryId(): string {
    return this.props.categoryId;
  }
}
