export const pizzas = [
  {
    id: 'classic',
    number: '01',
    category: 'meat',
    tone: 'peach',
    tag: 'THE CROWD FAVORITE',
    title: 'The Martian Classic',
    summary: 'Martian Meats, rich tomato sauce, and a generous orbit of Milky Way mozzarella.',
    description: 'Our signature take on a familiar favorite. Sourced from our Martian Meats neighbors and baked with a generous helping of Milky Way cheese.',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Milky Way mozzarella', 'Martian Meats', 'Fresh herbs'],
  },
  {
    id: 'splorg',
    number: '02',
    category: 'vegetarian',
    tone: 'green',
    tag: 'A TASTE OF OUR HOME PLANET',
    title: 'The Splorget Special',
    summary: 'Signature tangy Splorg, leafy greens, and Milky Way cheese. Mountain-grown goodness.',
    description: 'A little tang, a little green, and a whole lot of home. Featuring signature Splorg from the cloud-sphere farms of Splingling Peak.',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Signature Splorg', 'Milky Way mozzarella', 'Leafy greens and herbs'],
  },
  {
    id: 'cheese',
    number: '03',
    category: 'vegetarian',
    tone: 'yellow',
    tag: 'KEEP IT COSMIC. KEEP IT SIMPLE.',
    title: 'The Milky Way',
    summary: 'Our love letter to cheese. Creamy Milky Way dairy, tomato sauce, and fresh herbs.',
    description: 'Sometimes the simplest things travel the furthest. Creamy cheese, bright tomato sauce, and herbs make this our comfort-food constellation.',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Extra Milky Way mozzarella', 'Fresh herbs'],
  },
  {
    id: 'galaxy',
    number: '04',
    category: 'meat',
    tone: 'lilac',
    tag: 'THE BEST OF BOTH WORLDS',
    title: 'The Galaxy Supreme',
    summary: 'Martian Meats meet farm-fresh Splorg, with mozzarella to bring the whole galaxy together.',
    description: 'Two home planets, together on one pizza. Our signature Splorg and Martian Meats share an orbit of rich sauce and melted cheese.',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Milky Way mozzarella', 'Martian Meats', 'Signature Splorg', 'Fresh herbs'],
  },
];

export const filters = [
  { id: 'all', label: 'All pizzas', count: '04' },
  { id: 'meat', label: 'Martian Meats' },
  { id: 'vegetarian', label: 'Plant-powered' },
];

export const locations = [
  {
    id: 'mars',
    region: '01 / ORION SPUR',
    symbol: '◉',
    name: 'Mars',
    place: 'Hellas Planitia',
    text: 'A crater-side kitchen, close to our Martian Meats partners. Your home for a classic slice in the Terran System.',
    footer: 'MARTIAN MEATS · FRESH FROM THE SOURCE',
  },
  {
    id: 'splorget',
    region: '02 / PERSEUS ARM',
    symbol: '◎',
    name: 'Planet Splorget',
    place: 'Splingling Peak',
    text: 'Our home planet, high in the cloud-sphere. Signature Splorg farms and a kitchen with a view of the cosmos.',
    footer: 'HOMEGROWN SPLORG · OUR ORIGINAL ORBIT',
  },
];
