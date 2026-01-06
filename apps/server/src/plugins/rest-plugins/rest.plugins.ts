import { PluginCommonModule, VendurePlugin } from '@vendure/core';
import { ProductsController } from './api/products.controller';
import { Review } from './entities/review.entity';

@VendurePlugin({
  imports: [PluginCommonModule],
  controllers: [ProductsController],
    entities: [Review],
})
export class RestPlugin {}