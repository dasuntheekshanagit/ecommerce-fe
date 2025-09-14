import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@ecommerce/product-listing',
  app: () => System.import('@ecommerce/product-listing'),
  activeWhen: ['/products'],
});

registerApplication({
  name: '@ecommerce/shopping-cart',
  app: () => System.import('@ecommerce/shopping-cart'),
  activeWhen: ['/cart'],
});

registerApplication({
  name: '@ecommerce/user-profile',
  app: () => System.import('@ecommerce/user-profile'),
  activeWhen: ['/profile'],
});

registerApplication({
  name: '@ecommerce/admin-dashboard',
  app: () => System.import('@ecommerce/admin-dashboard'),
  activeWhen: ['/admin'],
});

registerApplication({
  name: '@ecommerce/data-steward-dashboard',
  app: () => System.import('@ecommerce/data-steward-dashboard'),
  activeWhen: ['/data-steward'],
});

start();
