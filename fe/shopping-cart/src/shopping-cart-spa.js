import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import ShoppingCart from './ShoppingCart';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: ShoppingCart,
  errorBoundary(err, info, props) {
    return <div>Error in Shopping Cart</div>;
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
