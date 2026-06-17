import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [], 
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetailComponent implements OnInit {
  
  product: Product | undefined; 

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id');
    
    if (productId) {
      this.product = this.productService.getProducts().find(p => {
        const nomePulito = p.name.toLowerCase().replace(/ /g, '-').replace(/[()]/g, '');
        return nomePulito === productId;
      });
    }
  }

  tornaAlloStore() {
    this.router.navigate(['/']);
  }
}