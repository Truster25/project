import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

// Entity imports
import { Product } from './product/entities/product.entity';
import { Category } from './category/entities/category.entity';
import { Cart } from './cart/entities/cart.entity';
import { CartItem } from './cart/entities/cart-item.entity';
import { User } from './auth/entities/user.entity';
import { Review } from './product/entities/review.entity';
import { Order } from './order/entities/order.entity';
import { OrderItem } from './order/entities/order-item.entity';

// Module imports
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './order/order.module';
import { PaymentModule } from './payment/payment.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // Load .env variables globally
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '12345',
      database: 'shop',
      entities: [User, Product, Category, Cart, CartItem, Review, Order, OrderItem],
      synchronize: true,
    }),

    AuthModule,
    ProductModule,
    CategoryModule,
    CartModule,
    OrdersModule, // ✅ Make sure this is added
    PaymentModule, // ✅ Make sure this is added
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
