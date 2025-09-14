import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@ecommerce/product-listing',
  app: () => import('product-listing/src/product-listing-spa'),
  activeWhen: ['/products'],
});

start();
