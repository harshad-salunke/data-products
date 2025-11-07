import { Route, Switch } from 'wouter';
import DataProductsPage from '../data-products';

export default function DataProductsPageExample() {
  return (
    <Switch>
      <Route path="/data-products/:domainId" component={DataProductsPage} />
      <Route>
        <DataProductsPage />
      </Route>
    </Switch>
  );
}
