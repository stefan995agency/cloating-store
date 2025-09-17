import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { SearchService } from '../services/search.service';
import { catchError, combineLatest, map, of, Subscription } from 'rxjs';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-grid.component.html',
  styleUrls: ['./product-grid.component.css']
})
export class ProductGridComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  columns = 3;
  currentPage = 1;
  itemsPerPage = 12;
  private sub = new Subscription();

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {
    const products$ = this.productService.getAll().pipe(
      catchError(err => { console.error(err); return of([] as Product[]); })
    );

    this.sub.add(
      combineLatest([products$, this.searchService.term$]).pipe(
        map(([products, termObj]) => {
          const normalized = products.map(p => ({ ...p, imageUrl: p.imageUrl?.replace(/'+$/, '') }));
          this.products = normalized;
          if (!termObj) {
            this.filteredProducts = [];
            return normalized;
          }
          const t = termObj.term.toLowerCase();
          if (termObj.filter === 'id') {
            return normalized.filter(p =>
              String((p as any).productId ?? (p as any).id ?? '').toLowerCase().includes(t)
            );
          }
          return normalized.filter(p =>
            (p.name ?? '').toLowerCase().includes(t) ||
            String((p as any).productId ?? (p as any).id ?? '').toLowerCase().includes(t)
          );
        })
      ).subscribe(list => {
        const activeFilter = this.searchService.getCurrent();
        this.filteredProducts = activeFilter ? list : [];
        this.currentPage = 1;
      })
    );
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
  get paginatedProducts(): Product[] {
    const source = this.searchService.getCurrent() ? this.filteredProducts : this.products;
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return source.slice(start, start + this.itemsPerPage);
  }
  get isFilterActiveAndEmpty(): boolean {
    return !!this.searchService.getCurrent() && this.filteredProducts.length === 0;
  }
  addToCart(product: Product) {
    this.cartService.addToCart(product);
    alert(`${product.name} proizvod je dodat u korpu!`);
  }
  totalPages(): number {
    const source = this.searchService.getCurrent() ? this.filteredProducts : this.products;
    return Math.max(1, Math.ceil(source.length / this.itemsPerPage));
  }
  selectProduct(product: Product) {
    this.selectedProduct = product;
  }
  closeModal() {
    this.selectedProduct = null;
  }
  setColumns(count: number) {
    this.columns = count;
  }
}
