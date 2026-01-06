import {
    Customer,
    CustomFieldsObject,
    DeepPartial,
    HasCustomFields,
    Product,
    VendureEntity
} from '@vendure/core';
import { Column, Entity, ManyToOne } from 'typeorm';

export class ReviewCustomFields {}

@Entity()
export class Review extends VendureEntity implements HasCustomFields {
    constructor(input?: DeepPartial<Review>) {
        super(input);
    }
    customFields: CustomFieldsObject;

@Column()
    rating: number;

    @Column('text')
    comment: string;

    @Column({ default: 'pending' })
    state: 'pending' | 'approved' | 'rejected';

    // Link the review to a Product
    @ManyToOne(type => Product)
    product: Product;

    // Link the review to a Customer
    @ManyToOne(type => Customer)
    author: Customer;
}
