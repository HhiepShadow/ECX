import { Inject, Injectable } from '@nestjs/common';
import {
  IProductRepository,
  PRODUCT_REPOSITORY,
} from '../../../domain/repositories/product.repository.interface';
import { CreateProductCommand } from './create-product.command';
import { Product } from '../../../domain/entities/product.entity';
import { randomUUID } from 'crypto';
import { Money } from '../../../domain/value-objects/money.vo';
import { ProductEventPublisher } from '../../../infrastructure/messaging/product-event.publisher';

@Injectable()
export class CreateProductHandler {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
    private readonly eventPublisher: ProductEventPublisher,
  ) {}

  async execute(command: CreateProductCommand): Promise<string> {
    const product = Product.create(randomUUID(), {
      name: command.name,
      description: command.description,
      price: Money.create(command.price),
      stock: command.stock,
      categoryId: command.categoryId,
    });

    await this.productRepository.save(product);

    const events = product.pullDomainEvents();
    await this.eventPublisher.publishAll(events);
    return product.id;
  }
}
