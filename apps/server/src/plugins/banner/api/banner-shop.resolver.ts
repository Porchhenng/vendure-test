import { Args, Query, Resolver } from '@nestjs/graphql';
import { Ctx, RequestContext } from '@vendure/core';
import { BannerService } from '../services/banner.service.ts';

@Resolver()
class BannerShopResolver {
    constructor(private bannerService: BannerService) {}

    @Query()
    activeBanner(@Ctx() ctx: RequestContext, @Args() args: { locationId: string; }) {
        return this.bannerService.getBanner(ctx, args.locationId);
    }
}