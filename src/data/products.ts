export interface Product {
  id: string;
  name: string;
  category: 'baby' | 'boy' | 'girl' | 'accessories';
  price: number;
  image: string;
  description: string;
  sizes: string[];
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Body Manga Curta Rosa',
    category: 'baby',
    price: 39.90,
    image: '/placeholder.svg',
    description: 'Body confortável em algodão 100%, perfeito para o dia a dia do bebê.',
    sizes: ['RN', 'P', 'M', 'G'],
    featured: true,
  },
  {
    id: '2',
    name: 'Macacão Jeans Menino',
    category: 'boy',
    price: 89.90,
    image: '/placeholder.svg',
    description: 'Macacão jeans estiloso com bolsos e alças ajustáveis.',
    sizes: ['2', '4', '6', '8'],
    featured: true,
  },
  {
    id: '3',
    name: 'Vestido Floral Rosa',
    category: 'girl',
    price: 79.90,
    image: '/placeholder.svg',
    description: 'Vestido delicado com estampa floral e laço nas costas.',
    sizes: ['2', '4', '6', '8'],
    featured: true,
  },
  {
    id: '4',
    name: 'Gorro de Bebê Azul',
    category: 'accessories',
    price: 24.90,
    image: '/placeholder.svg',
    description: 'Gorro macio em malha para manter o bebê aquecido.',
    sizes: ['Único'],
    featured: false,
  },
  {
    id: '5',
    name: 'Conjunto Moletom Menino',
    category: 'boy',
    price: 129.90,
    image: '/placeholder.svg',
    description: 'Conjunto de moletom com capuz e calça, ideal para dias frios.',
    sizes: ['4', '6', '8', '10'],
    featured: true,
  },
  {
    id: '6',
    name: 'Sapatinho de Bebê',
    category: 'accessories',
    price: 34.90,
    image: '/placeholder.svg',
    description: 'Sapatinho confortável em tecido macio para os primeiros passos.',
    sizes: ['14', '15', '16', '17'],
    featured: false,
  },
  {
    id: '7',
    name: 'Blusa Manga Longa Menina',
    category: 'girl',
    price: 49.90,
    image: '/placeholder.svg',
    description: 'Blusa em malha com aplicação de estrelas brilhantes.',
    sizes: ['2', '4', '6', '8', '10'],
    featured: false,
  },
  {
    id: '8',
    name: 'Pijama Bebê Estampado',
    category: 'baby',
    price: 54.90,
    image: '/placeholder.svg',
    description: 'Pijama em algodão com estampa de animais, confortável e fofo.',
    sizes: ['RN', 'P', 'M', 'G'],
    featured: true,
  },
  {
    id: '9',
    name: 'Bermuda Tactel Menino',
    category: 'boy',
    price: 44.90,
    image: '/placeholder.svg',
    description: 'Bermuda esportiva em tactel com bolsos e cordão ajustável.',
    sizes: ['4', '6', '8', '10', '12'],
    featured: false,
  },
  {
    id: '10',
    name: 'Conjunto Saia e Blusa',
    category: 'girl',
    price: 99.90,
    image: '/placeholder.svg',
    description: 'Conjunto delicado com saia rodada e blusa de alcinha.',
    sizes: ['2', '4', '6', '8'],
    featured: true,
  },
  {
    id: '11',
    name: 'Meia Colorida Kit 3 Pares',
    category: 'accessories',
    price: 29.90,
    image: '/placeholder.svg',
    description: 'Kit com 3 pares de meias coloridas em algodão.',
    sizes: ['0-6m', '6-12m', '1-2a'],
    featured: false,
  },
  {
    id: '12',
    name: 'Camiseta Dinossauro',
    category: 'boy',
    price: 39.90,
    image: '/placeholder.svg',
    description: 'Camiseta divertida com estampa de dinossauro em alto relevo.',
    sizes: ['2', '4', '6', '8', '10'],
    featured: false,
  },
];

export const categories = [
  { id: 'baby', name: 'Bebê', icon: '👶' },
  { id: 'boy', name: 'Menino', icon: '👦' },
  { id: 'girl', name: 'Menina', icon: '👧' },
  { id: 'accessories', name: 'Acessórios', icon: '🎀' },
];
