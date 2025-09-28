import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard) // 👈 Apply the JWT guard to all routes in this controller
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  async getCart(@Req() req) {
    const userId = req.user.userId; // must match your JwtStrategy
    return this.cartService.getCart(userId);
  }

  @Post()
  async addItem(@Req() req, @Body() body: { productId: string; quantity: number }) {
    const userId = req.user.userId;
    return this.cartService.addItemToCart(userId, body.productId, body.quantity);
  }

  @Delete(':itemId')
  async removeItem(@Req() req, @Param('itemId') itemId: string) {
    const userId = req.user.userId;
    return this.cartService.removeItemFromCart(userId, itemId);
  }

  @Delete()
  async clearCart(@Req() req) {
    const userId = req.user.userId;
    return this.cartService.clearCart(userId);
  }
}
