import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import DataStewardDashboard from './DataStewardDashboard';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: DataStewardDashboard,
  errorBoundary(err, info, props) {
    return <div>Error in Data Steward Dashboard</div>;
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
