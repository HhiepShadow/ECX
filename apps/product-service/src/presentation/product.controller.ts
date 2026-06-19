import { GetProductByIdHandler } from './../app/commands/get-product-by-id/get-product-by-id.handler';
import { Controller } from '@nestjs/common';
import { CreateProductHandler } from '../app/commands/create-product/create-product.handler';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateProductCommand } from '../app/commands/create-product/create-product.command';
import { GetProductByIdQuery } from '../app/commands/get-product-by-id/get-product-by-id.query';

@Controller('product')
export class ProductController {
  constructor(
    private readonly createProductHandler: CreateProductHandler,
    private readonly getProductByIdHandler: GetProductByIdHandler,
  ) {}

  @MessagePattern('product.create')
  async createProduct(
    @Payload()
    data: {
      name: string;
      description: string;
      price: number;
      stock: number;
      categoryId: string;
    },
  ) {
    const command = new CreateProductCommand(
      data.name,
      data.description,
      data.price,
      data.stock,
      data.categoryId,
    );

    const id = await this.createProductHandler.execute(command);

    return {
      success: true,
      productId: id,
    };
  }

  @MessagePattern('product.findById')
  async getProductById(@Payload() data: { id: string }) {
    const query = new GetProductByIdQuery(data.id);
    const product = await this.getProductByIdHandler.execute(query);
    return {
      success: true,
      product,
    };
  }
}
