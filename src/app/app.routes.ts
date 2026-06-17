import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProductList } from './product-list/product-list';
import { ProductDetailComponent } from './components/product-detail/product-detail';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductList },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: '**', component: NotFound }
  
];

