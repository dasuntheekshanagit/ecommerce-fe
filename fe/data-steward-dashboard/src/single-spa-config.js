import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@ecommerce/data-steward-dashboard',
  app: () => import('data-steward-dashboard/src/data-steward-dashboard-spa'),
  activeWhen: ['/data-steward'],
});

start();
