import { Args, Mutation, Resolver, Query } from '@nestjs/graphql';
import { Allow, Ctx, Permission, RequestContext } from '@vendure/core';
import { ReviewService } from '../services/review.service';

@Resolver()
export class ProductReviewResolver {
    constructor(private reviewService: ReviewService) {}

    @Mutation()
    @Allow(Permission.Authenticated) // Only logged-in users can review
    async submitReview(
        @Ctx() ctx: RequestContext, 
        @Args() args: any
    ) {
        // This calls the service we created in the previous step
        return this.reviewService.create(ctx, args);
    }
}