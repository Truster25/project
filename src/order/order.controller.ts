import { Controller, Post, Param, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderStatus } from './entities/order.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  // Checkout a user's cart
  @Post(':userId/checkout')
  checkout(@Param('userId') userId: string) {
    return this.orderService.checkout(userId);
  }

  // Get all orders of a specific user
  @Get(':userId')
  getOrders(@Param('userId') userId: string) {
    return this.orderService.getOrders(userId);
  }

  // Admin: Get all orders
  @Get()
  getAllOrders() {
    return this.orderService.getOrders(); // now works with optional userId
  }

  // Update order status (admin)
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
    return this.orderService.updateStatus(id, status);
  }
}
