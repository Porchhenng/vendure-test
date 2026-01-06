// products.controller.ts
import { Controller, Get } from '@nestjs/common';
import { Allow, Ctx, Permission, ProductService, RequestContext } from '@vendure/core';

@Allow(Permission.ReadProduct)
@Controller('products')
export class ProductsController {
    constructor(private productService: ProductService) {
    }

    @Get()
    findAll(@Ctx() ctx: RequestContext) {
        return this.productService.findAll(ctx);
    }
}