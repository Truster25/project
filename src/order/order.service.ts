import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CartService } from '../cart/cart.service';
import { ProductService } from '../product/product.service';
import { User } from '../auth/entities/user.entity';
import { Cart } from '../cart/entities/cart.entity';
import { CartItem } from '../cart/entities/cart-item.entity';
import { OrderStatus } from './entities/order.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order) private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem) private orderItemRepository: Repository<OrderItem>,
    private readonly cartService: CartService,
    private readonly productService: ProductService,
  ) {}

  // Checkout a user's cart
  async checkout(userId: string): Promise<Order> {
    const cart = await this.cartService.getCart(userId);

    if (!cart || cart.items.length === 0) {
      throw new NotFoundException('Cart is empty or does not exist.');
    }

    const order = this.orderRepository.create({
  user: { id: userId } as User,
  items: cart.items.map((item: CartItem) => ({
    product: { id: item.product.id },
    quantity: item.quantity,
    price: item.product.price, // ✅ must provide price
  })),
  status: OrderStatus.PENDING,
});

    const savedOrder = await this.orderRepository.save(order);

    // Clear cart after checkout
    await this.cartService.clearCart(userId);

    return savedOrder;
  }

  // Get orders for a specific user OR all orders if userId is not provided
  async getOrders(userId?: string): Promise<Order[]> {
    if (userId) {
      return this.orderRepository.find({
        where: { user: { id: userId } },
        relations: ['items', 'items.product'],
      });
    }

    // Admin: get all orders
    return this.orderRepository.find({
      relations: ['items', 'items.product', 'user'],
    });
  }

  // Update order status
  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found.');

    order.status = status;
    return this.orderRepository.save(order);
  }
}
