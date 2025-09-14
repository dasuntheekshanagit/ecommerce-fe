import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import UserProfile from './UserProfile';

const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: UserProfile,
  errorBoundary(err, info, props) {
    return <div>Error in User Profile</div>;
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
