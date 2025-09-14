import { registerApplication, start } from 'single-spa';

registerApplication({
  name: '@ecommerce/user-profile',
  app: () => import('user-profile/src/user-profile-spa'),
  activeWhen: ['/profile'],
});

start();
