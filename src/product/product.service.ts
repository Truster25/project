import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../category/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,

    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
  ) {}

  // Create product
  async create(dto: CreateProductDto) {
    const category = await this.categoryRepo.findOne({ where: { id: dto.categoryId } });
    if (!category) throw new NotFoundException('Category not found');

    const product = this.productRepo.create({ ...dto, category });
    return this.productRepo.save(product);
  }

  // Get all products
  findAll() {
    return this.productRepo.find();
  }

  // Get product by ID
  async findById(id: string) {
    const product = await this.productRepo.findOne({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  // Update product
  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findById(id);

    if (dto.categoryId) {
      const category = await this.categoryRepo.findOne({ where: { id: dto.categoryId } });
      if (!category) throw new NotFoundException('Category not found');
      product.category = category;
    }

    Object.assign(product, dto);
    return this.productRepo.save(product);
  }

  // Update inventory (stock)
  async updateInventory(productId: string, quantity: number) {
    const product = await this.productRepo.findOne({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    if (product.stock < quantity) {
      throw new Error('Not enough stock');
    }

    product.stock -= quantity;
    return this.productRepo.save(product);
  }
}
