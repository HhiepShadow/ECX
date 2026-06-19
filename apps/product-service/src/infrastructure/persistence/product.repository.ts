import { Injectable } from '@nestjs/common';
import { IProductRepository } from '../../domain/repositories/product.repository.interface';
import { PrismaService } from './prisma.service';
import { Product } from '../../domain/entities/product.entity';
import { Money } from '../../domain/value-objects/money.vo';

@Injectable()
export class ProductRepository implements IProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(product: Product): Promise<void> {
    await this.prisma.product.upsert({
      where: { id: product.id },
      create: {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price.amount,
        categoryId: product.categoryId,
      },
      update: {
        name: product.name,
        stock: product.stock,
      },
    });
  }

  async findById(id: string): Promise<Product | null> {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) return null;

    return Product.fromPersistence(product.id, {
      name: product.name,
      description: product.description,
      price: Money.create(Number(product.price)),
      stock: product.stock,
      categoryId: product.categoryId,
    });
  }

  async findByCategoryId(
    categoryId: string,
    page: number,
    limit: number,
  ): Promise<Product[]> {
    const products = await this.prisma.product.findMany({
      where: { categoryId },
      skip: (page - 1) * limit,
      take: limit,
    });

    return products.map((product) =>
      Product.fromPersistence(product.id, {
        name: product.name,
        description: product.description,
        price: Money.create(Number(product.price)),
        stock: product.stock,
        categoryId: product.categoryId,
      }),
    );
  }
}
