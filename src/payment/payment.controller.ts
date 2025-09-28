import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('checkout')
  async checkout(
    @Body() body: { orderId: string; amount: number; token: string },
  ) {
    return this.paymentService.processPayment(
      body.orderId,
      body.amount,
      body.token,
    );
  }
}
