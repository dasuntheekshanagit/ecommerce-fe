import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@ecommerce/shopping-cart',
  app: () => import('shopping-cart/src/shopping-cart-spa'),
  activeWhen: ['/cart'],
});

start();
