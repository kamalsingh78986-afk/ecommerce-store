import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ProductGridComponent } from './components/product-grid/product-grid.component';
import { CartModalComponent } from './components/cart-modal/cart-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    SidebarComponent,
    ProductGridComponent,
    CartModalComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  storeName = 'John Doe Store';
  categories: string[] = [];
  selectedCategory: string = 'All';
  searchTerm: string = '';
  displayedProducts: Product[] = [];
  isCartOpen: boolean = false;

  constructor(private productService: ProductService) {
    this.categories = this.productService.getCategories();
    this.displayedProducts = this.productService.getProducts();
  }

  onCategorySelected(category: string): void {
    this.selectedCategory = category;
    this.searchTerm = '';
    this.displayedProducts = this.productService.getProductsByCategory(category);
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.selectedCategory = 'All';
    this.displayedProducts = this.productService.searchProducts(term);
  }

  onCartToggle(): void {
    this.isCartOpen = !this.isCartOpen;
  }

  get gridTitle(): string {
    if (this.searchTerm && this.searchTerm.trim() !== '') {
      return `Search results for "${this.searchTerm}"`;
    }
    return this.selectedCategory === 'All' ? 'All Products' : this.selectedCategory;
  }
}
