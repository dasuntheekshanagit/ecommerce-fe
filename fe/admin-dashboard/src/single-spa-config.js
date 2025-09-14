import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@ecommerce/admin-dashboard',
  app: () => import('admin-dashboard/src/admin-dashboard-spa'),
  activeWhen: ['/admin'],
});

start();
