import {
    DeepPartial,
    HasCustomFields,
    VendureEntity
} from '@vendure/core';
import { Column, Entity } from 'typeorm';

export class ReviewCustomFields {}

@Entity()
export class Review extends VendureEntity implements HasCustomFields {
    constructor(input?: DeepPartial<Review>) {
        super(input);
    }

    @Column()
    code: string;

    @Column(type => ReviewCustomFields)
    customFields: ReviewCustomFields;
}
