import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { Allow, Ctx, RequestContext, Permission, Transaction } from '@vendure/core';
import { BannerService } from '../services/banner.service.ts';

@Resolver()
class BannerAdminResolver {
    constructor(private bannerService: BannerService) {}

    @Allow(Permission.UpdateSettings)
    @Transaction()
    @Mutation()
    setBannerText(@Ctx() ctx: RequestContext, @Args() args: { locationId: string; text: string; }) {
        return this.bannerService.setBannerText(ctx, args.locationId, args.text);
    }
}