import { Inject, Injectable } from '@nestjs/common';
import {
  IProductRepository,
  PRODUCT_REPOSITORY,
} from '../../../domain/repositories/product.repository.interface';
import { GetProductByIdQuery } from './get-product-by-id.query';
import { Product } from '../../../domain/entities/product.entity';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class GetProductByIdHandler {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
  ) {}

  async execute(query: GetProductByIdQuery) {
    const cacheKey = `product:${query.id}`;
    const cached = await this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const product = await this.productRepository.findById(query.id);
    if (!product) return null;

    const dto = {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      categoryId: product.categoryId,
    };

    await this.cache.set(cacheKey, dto);
    return dto;
  }
}
