import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 'P001',
      name: 'Wireless Headphones',
      description: 'Noise-cancelling wireless headphones with 30-hour battery life',
      price: 79.99,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      inStock: true,
      category: 'Electronics'
    },
    {
      id: 'P002',
      name: 'Smart Watch',
      description: 'Fitness tracking smart watch with heart rate monitor',
      price: 149.99,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      inStock: true,
      category: 'Electronics'
    },
    {
      id: 'P003',
      name: 'Bluetooth Speaker',
      description: 'Portable waterproof Bluetooth speaker with deep bass',
      price: 39.99,
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      inStock: false,
      category: 'Electronics'
    },
    {
      id: 'P004',
      name: 'Table Lamp',
      description: 'Modern LED table lamp with adjustable brightness',
      price: 24.99,
      imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
      inStock: true,
      category: 'Home'
    },
    {
      id: 'P005',
      name: 'Throw Pillow Set',
      description: 'Set of 2 decorative throw pillows for sofa and bed',
      price: 19.99,
      imageUrl: 'https://images.unsplash.com/photo-1592789705501-f9ae4287c4a9?w=400',
      inStock: true,
      category: 'Home'
    },
    {
      id: 'P006',
      name: 'Ceramic Dinner Set',
      description: '16-piece ceramic dinnerware set for everyday use',
      price: 59.99,
      imageUrl: 'https://images.unsplash.com/photo-1584346133934-a3afd2a33c6a?w=400',
      inStock: true,
      category: 'Home'
    },
    {
      id: 'P007',
      name: 'Garden Trowel',
      description: 'Durable stainless steel hand trowel for gardening',
      price: 12.99,
      imageUrl: 'https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=400',
      inStock: true,
      category: 'Garden'
    },
    {
      id: 'P008',
      name: 'Ceramic Plant Pot',
      description: 'Large ceramic plant pot with drainage hole',
      price: 17.99,
      imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
      inStock: false,
      category: 'Garden'
    },
    {
      id: 'P009',
      name: 'Garden Hose 50ft',
      description: 'Flexible expandable garden hose with spray nozzle',
      price: 34.99,
      imageUrl: 'https://images.unsplash.com/photo-1599685315640-4a9ba002cd42?w=400',
      inStock: true,
      category: 'Garden'
    },
    {
      id: 'P010',
      name: 'Men\'s Denim Jacket',
      description: 'Classic fit denim jacket for all seasons',
      price: 54.99,
      imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      inStock: true,
      category: 'Clothes'
    },
    {
      id: 'P011',
      name: 'Women\'s Summer Dress',
      description: 'Lightweight floral summer dress',
      price: 29.99,
      imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      inStock: true,
      category: 'Clothes'
    },
    {
      id: 'P012',
      name: 'Running Shoes',
      description: 'Lightweight breathable running shoes with cushioned sole',
      price: 69.99,
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      inStock: true,
      category: 'Clothes'
    },
    {
      id: 'P013',
      name: 'Mystery Novel',
      description: 'Best-selling mystery thriller paperback novel',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
      inStock: true,
      category: 'Books'
    },
    {
      id: 'P014',
      name: 'Cookbook Collection',
      description: 'Hardcover cookbook with 200+ recipes from around the world',
      price: 27.99,
      imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400',
      inStock: false,
      category: 'Books'
    },
    {
      id: 'P015',
      name: 'Kids Story Book Set',
      description: 'Set of 5 illustrated story books for children',
      price: 22.99,
      imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
      inStock: true,
      category: 'Books'
    }
  ];

  private categories: string[] = ['Electronics', 'Home', 'Garden', 'Clothes', 'Books'];

  getProducts(): Product[] {
    return this.products;
  }

  getCategories(): string[] {
    return this.categories;
  }

  getProductsByCategory(category: string): Product[] {
    if (!category || category === 'All') {
      return this.products;
    }
    return this.products.filter(p => p.category === category);
  }

  searchProducts(term: string): Product[] {
    if (!term || term.trim() === '') {
      return this.products;
    }
    const lowerTerm = term.toLowerCase().trim();
    return this.products.filter(p =>
      p.name.toLowerCase().includes(lowerTerm) ||
      p.description.toLowerCase().includes(lowerTerm) ||
      p.category.toLowerCase().includes(lowerTerm)
    );
  }
}
