import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule],
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.css']
})
export class InventoryComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  showModal = false;
  editingProduct: Product | null = null;
  displayedColumns = ['name', 'price', 'stock', 'categoryNames', 'actions'];
  filteredProducts: Product[] = [];
  selectedCategory = '';
  searchTerm = '';

  constructor(private productService: ProductService, private snackBar: MatSnackBar) {}

  filterByCategory() {
    this.filteredProducts = this.products.filter(p =>
      p.categoryNames?.includes(this.selectedCategory)
    );  }

  filterProducts() {
    const term = this.searchTerm.toLowerCase();
    this.filteredProducts = this.products.filter(p =>
      (!this.selectedCategory || p.categoryNames?.includes(this.selectedCategory)) &&
      (p.name.toLowerCase().includes(term) || p.productId.toString().includes(term))
    );
  }

  filterBySearch() {
    const term = this.searchTerm.toLowerCase();
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.productId.toString().includes(term) ||
      p.productId?.toString().includes(term)
    );
  }
  showToast(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  ngOnInit(): void {
    this.productService.getAll().subscribe((data: Product[]) => {
      this.products = data;
      this.filteredProducts = data;
      this.categories = [
        ...new Set(data.flatMap(p => p.categoryNames ?? []))
      ];
    });
  }

  loadProducts() {
    this.productService.getAll().subscribe(data => this.products = data);
  }

  openModal() {
    this.editingProduct = {
      productId: 0,
      name: '',
      description: '',
      price: 0,
      size: '',
      stock: 0,
      imageUrl: '',
      userId: 1
    };
    this.showModal = true;
  }

  editProduct(product: Product) {
    this.editingProduct = { ...product };
    this.showModal = true;
  }

  deleteProduct(id: number) {
    this.productService.delete(id).subscribe(() => this.loadProducts());
    this.showToast('Product updated successfully');
  }

  confirmSave() {
    const action = this.editingProduct?.productId
      ? this.productService.update(this.editingProduct!)
      : this.productService.create(this.editingProduct!);

    action.subscribe(() => {
      this.closeModal();
      this.loadProducts();
      this.showToast('Product updated successfully');
    });
  }


  closeModal() {
    this.showModal = false;
    this.editingProduct = null;
  }
}



