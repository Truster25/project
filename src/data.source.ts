import { DataSource } from 'typeorm';
import { User } from './auth/entities/user.entity';
import { Product } from './product/entities/product.entity';
import { Category } from './category/entities/category.entity';
import { Cart } from './cart/entities/cart.entity';
import { CartItem } from './cart/entities/cart-item.entity';
import { Order } from './order/entities/order.entity';
import { OrderItem } from './order/entities/order-item.entity';
import { Review } from './product/entities/review.entity';
import { AddShippedToOrderStatus1695840000000 } from './migration/AddShippedToOrderStatus1695840000000';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres', // your DB username
  password: '12345',    // your DB password
  database: 'shop',      // your DB name
  synchronize: false,
  logging: true,
  entities: [
    User,
    Product,
    Category,
    Cart,
    CartItem,
    Order,
    OrderItem,
    Review,
  ],
  migrations: [AddShippedToOrderStatus1695840000000],
  subscribers: [],
});
