export interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  images: string[]
  description: string
  sizes?: string[]
  colors?: string[]
  reviews?: Review[]
}

export interface Review {
  id: string
  author: string
  rating: number
  comment: string
}

export const categories = ['Bags', 'Jewelry', 'Vases', 'Shawls', 'Paintings', 'Books']

export const products: Product[] = [
  {
    id: '1',
    name: 'Leather Tote Bag',
    price: 185,
    category: 'Bags',
    image: '/products/bag-1.jpg',
    images: ['/products/bag-1.jpg', '/products/bag-1-2.jpg', '/products/bag-1-3.jpg'],
    description: 'Timeless leather tote perfect for everyday use. Handcrafted with premium materials.',
    sizes: ['S', 'M', 'L'],
    colors: ['Tan', 'Brown', 'Black'],
    reviews: [
      { id: '1', author: 'Sarah M.', rating: 5, comment: 'Excellent quality and style' },
      { id: '2', author: 'Emma L.', rating: 5, comment: 'Perfect size and color' },
    ],
  },
  {
    id: '2',
    name: 'Gold Necklace',
    price: 245,
    category: 'Jewelry',
    image: '/products/jewelry-1.jpg',
    images: ['/products/jewelry-1.jpg', '/products/jewelry-1-2.jpg', '/products/jewelry-1-3.jpg'],
    description: 'Elegant gold necklace with intricate pendant design. 18k gold-plated.',
    colors: ['Gold', 'Silver', 'Rose Gold'],
    reviews: [
      { id: '1', author: 'Jessica P.', rating: 5, comment: 'Beautiful piece' },
    ],
  },
  {
    id: '3',
    name: 'Ceramic Vase',
    price: 95,
    category: 'Vases',
    image: '/products/vase-1.jpg',
    images: ['/products/vase-1.jpg', '/products/vase-1-2.jpg', '/products/vase-1-3.jpg'],
    description: 'Hand-thrown ceramic vase with unique glaze finish. Perfect for fresh flowers.',
    colors: ['Cream', 'Gray', 'White'],
    reviews: [
      { id: '1', author: 'Michelle R.', rating: 5, comment: 'Stunning addition to my home' },
    ],
  },
  {
    id: '4',
    name: 'Silk Shawl',
    price: 120,
    category: 'Shawls',
    image: '/products/shawl-1.jpg',
    images: ['/products/shawl-1.jpg', '/products/shawl-1-2.jpg', '/products/shawl-1-3.jpg'],
    description: 'Luxurious silk shawl with hand-dyed patterns. Versatile and elegant.',
    colors: ['Terracotta', 'Navy', 'Cream'],
    reviews: [
      { id: '1', author: 'Anna K.', rating: 5, comment: 'Soft and beautiful' },
    ],
  },
  {
    id: '5',
    name: 'Abstract Painting',
    price: 450,
    category: 'Paintings',
    image: '/products/painting-1.jpg',
    images: ['/products/painting-1.jpg', '/products/painting-1-2.jpg', '/products/painting-1-3.jpg'],
    description: 'Original abstract painting on canvas. A statement piece for any space.',
    reviews: [
      { id: '1', author: 'David T.', rating: 5, comment: 'Exceptional artwork' },
    ],
  },
  {
    id: '6',
    name: 'Art Book',
    price: 65,
    category: 'Books',
    image: '/products/book-1.jpg',
    images: ['/products/book-1.jpg', '/products/book-1-2.jpg', '/products/book-1-3.jpg'],
    description: 'Beautifully illustrated art book exploring contemporary design and culture.',
    reviews: [
      { id: '1', author: 'Lisa H.', rating: 5, comment: 'Gorgeous coffee table book' },
    ],
  },
  {
    id: '7',
    name: 'Woven Crossbody Bag',
    price: 145,
    category: 'Bags',
    image: '/products/bag-2.jpg',
    images: ['/products/bag-2.jpg', '/products/bag-2-2.jpg', '/products/bag-2-3.jpg'],
    description: 'Sustainable woven bag perfect for travel. Adjustable crossbody strap.',
    sizes: ['One Size'],
    colors: ['Natural', 'Black', 'Tan'],
    reviews: [
      { id: '1', author: 'Tom B.', rating: 5, comment: 'Great quality and style' },
    ],
  },
  {
    id: '8',
    name: 'Pearl Earrings',
    price: 180,
    category: 'Jewelry',
    image: '/products/jewelry-2.jpg',
    images: ['/products/jewelry-2.jpg', '/products/jewelry-2-2.jpg', '/products/jewelry-2-3.jpg'],
    description: 'Elegant pearl earrings with gold accents. Classic and timeless.',
    colors: ['Gold', 'Silver'],
    reviews: [
      { id: '1', author: 'Rachel L.', rating: 5, comment: 'Perfect for any occasion' },
    ],
  },
  {
    id: '9',
    name: 'Glass Vase Set',
    price: 150,
    category: 'Vases',
    image: '/products/vase-2.jpg',
    images: ['/products/vase-2.jpg', '/products/vase-2-2.jpg', '/products/vase-2-3.jpg'],
    description: 'Set of three hand-blown glass vases in complementary sizes.',
    colors: ['Clear', 'Smoky', 'Frosted'],
    reviews: [
      { id: '1', author: 'Patricia M.', rating: 5, comment: 'Beautiful set' },
    ],
  },
]
