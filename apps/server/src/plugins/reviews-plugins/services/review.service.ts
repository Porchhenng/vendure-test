import { RequestContext, TransactionalConnection } from "@vendure/core";
import { Review } from "../entities/review.entity";

@Injectable()
export class ReviewService {
    constructor(private connection: TransactionalConnection) {}

    async create(ctx: RequestContext, input: any): Promise<Review> {
        const newReview = new Review({
            rating: input.rating,
            comment: input.comment,
            product: { id: input.productId },
            author: { id: ctx.activeUserId }, // Get user from context
            state: 'pending',
        });
        return this.connection.getRepository(ctx, Review).save(newReview);
    }

    async getReviewsByProduct(ctx: RequestContext, productId: string) {
        return this.connection.getRepository(ctx, Review).find({
            where: { product: { id: productId }, state: 'approved' },
        });
    }
}

function Injectable(): (target: typeof ReviewService) => void | typeof ReviewService {
    throw new Error("Function not implemented.");
}
