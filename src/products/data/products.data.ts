import { SeedProductDto } from '../dto/seed-product.dto';

export const PRODUCTS_SEED: SeedProductDto[] = [
  {
    name: 'Mouse inalámbrico',
    description: 'Mouse inalámbrico ergonómico',
    price: 25,
    stock: 100,
    categoryName: 'Electrónica',
  },
  {
    name: 'Teclado mecánico',
    description: 'Teclado mecánico retroiluminado',
    price: 80,
    stock: 50,
    categoryName: 'Electrónica',
  },
  {
    name: 'Camiseta deportiva',
    description: 'Camiseta transpirable para entrenamiento',
    price: 30,
    stock: 200,
    categoryName: 'Ropa',
    imgUrl: 'https://example.com/camiseta.png',
  },
];
