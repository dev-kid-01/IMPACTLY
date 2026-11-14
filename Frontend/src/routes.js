import React from 'react';
import { BrowserRouter, Route, Switch, Redirect } from 'react-router-dom';

import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NewInitiative from './pages/NewInitiative';
import ProtectedRoute from './components/ProtectedRoute';

export default function Routes() {
  return (
    <BrowserRouter>
      <Switch>
        {/* Public Routes */}
        <Route path="/" exact component={Landing} />
        <Route path="/login" component={SignIn} />
        <Route path="/register" component={Register} />

        {/* Protected Dashboard Routes */}
        <ProtectedRoute path="/dashboard" component={Dashboard} />
        <ProtectedRoute path="/profile" component={Dashboard} />

        {/* Protected Initiative Creation Routes */}
        <ProtectedRoute path="/initiatives/new" component={NewInitiative} />
        <ProtectedRoute path="/incidents/new" component={NewInitiative} />

        {/* Fallback to Home */}
        <Redirect to="/" />
      </Switch>
    </BrowserRouter>
  );
}
