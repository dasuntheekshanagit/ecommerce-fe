import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import AdminDashboard from './AdminDashboard';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: AdminDashboard,
  errorBoundary(err, info, props) {
    return <div>Error in Admin Dashboard</div>;
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
