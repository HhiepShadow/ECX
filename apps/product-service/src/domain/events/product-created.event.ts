import { DomainEvent } from '@server/kernel';

export class ProductCreatedEvent extends DomainEvent {
  readonly eventName: string = 'product.created';

  constructor(
    public readonly productId: string,
    public readonly name: string,
    public readonly price: number,
  ) {
    super();
  }
}
