import { Product } from '../entities/product.entity';

export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');

export interface IProductRepository {
  save(product: Product): Promise<void>;
  findById(id: string): Promise<Product | null>;
  findByCategoryId(
    categoryId: string,
    page: number,
    limit: number,
  ): Promise<Product[]>;
}
