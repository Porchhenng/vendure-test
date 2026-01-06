import { PluginCommonModule, Type, VendurePlugin } from '@vendure/core';

import { REVIEWS_PLUGINS_PLUGIN_OPTIONS } from './constants';
import { PluginInitOptions } from './types';
import { Review } from './entities/review.entity';
import { shopApiExtensions } from './api/api-extension';
import { ProductReviewResolver } from './api/product-review.resolver';

@VendurePlugin({
    imports: [PluginCommonModule],
    providers: [{ provide: REVIEWS_PLUGINS_PLUGIN_OPTIONS, useFactory: () => ReviewsPluginsPlugin.options }],
    configuration: config => {
        // Plugin-specific configuration
        // such as custom fields, custom permissions,
        // strategies etc. can be configured here by
        // modifying the `config` object.
        return config;
    },
    compatibility: '^3.0.0',
    entities: [Review],
    shopApiExtensions: {
        schema: shopApiExtensions,
        resolvers: [ProductReviewResolver], 
    },
})
export class ReviewsPluginsPlugin {
    static options: PluginInitOptions;

    static init(options: PluginInitOptions): Type<ReviewsPluginsPlugin> {
        this.options = options;
        return ReviewsPluginsPlugin;
    }
}


