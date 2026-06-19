import {
  Body,
  Controller,
  Get,
  Inject,
  OnModuleInit,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { ApiTags } from '@nestjs/swagger';
import { CreateProductDto } from './dtos/create-product.dto';
import { lastValueFrom } from 'rxjs';

@ApiTags('Products')
@Controller('product')
export class ProductController implements OnModuleInit {
  constructor(
    @Inject('PRODUCT_KAFKA_CLIENT') private readonly client: ClientKafka,
  ) {}

  async onModuleInit() {
    this.client.subscribeToResponseOf('product.create');
    this.client.subscribeToResponseOf('product.findById');
    await this.client.connect();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() dto: CreateProductDto) {
    return await lastValueFrom(this.client.send('product.create', dto));
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return await lastValueFrom(
      this.client.send('product.findById', JSON.stringify({ id })),
    );
  }
}
