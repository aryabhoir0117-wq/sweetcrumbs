export const brand = {
  name: 'Sweet Crumbs',
  tagline: 'A little sweetness, beautifully made.',
  address: ['24 Honeycomb Lane', 'Willowbrook, NY 10000'],
  email: 'hello@sweetcrumbs.example',
  phone: '+1 (212) 555-0148',
  instagram: 'https://www.instagram.com/',
  hours: [['Tue–Fri', '8 am – 5 pm'], ['Sat–Sun', '8 am – 3 pm'], ['Monday', 'Closed']],
}

export const links = [['Home', 'home'], ['Our Story', 'story'], ['Menu', 'menu'], ['Gallery', 'gallery'], ['Contact', 'contact']] as const
export const categories = ['Cakes', 'Pastries', 'Cookies', 'Breads'] as const
export type Category = (typeof categories)[number]
export type BakeryImage = { image: string; alt: string; caption?: string }
export type Product = BakeryImage & { name: string; description: string; price: string; category: Category; note: string }
export const imagePath = (name: string) => `${import.meta.env.BASE_URL}bakery/${name}.webp`

export const products: Product[] = [
  { name: 'Chocolate Croissant', description: 'Flaky layers, dark chocolate center.', price: '$4.50', category: 'Pastries', image: 'chocolate', alt: 'Golden chocolate croissants on parchment', note: 'Our butter-laminated dough, folded around two batons of dark chocolate and baked until deeply golden.' },
  { name: 'Strawberry Cake', description: 'Vanilla sponge, berries & cream.', price: '$7.00 / slice', category: 'Cakes', image: 'strawberry', alt: 'A slice of pink strawberry layer cake with fresh berries', note: 'Soft vanilla sponge layered with strawberry preserve and cloud-like cream, finished with fresh berries.' },
  { name: 'Cinnamon Rolls', description: 'Soft cinnamon swirls, vanilla glaze.', price: '$5.00', category: 'Pastries', image: 'cinnamon', alt: 'Soft cinnamon rolls drizzled with vanilla glaze', note: 'A pillowy, buttery dough rolled with brown sugar and cinnamon, then glazed while still warm.' },
  { name: 'Butter Cookies', description: 'Crumbly, buttery, and just sweet enough.', price: '$6.00 / pack', category: 'Cookies', image: 'cookies', alt: 'A stack of golden fluted butter cookies', note: 'Tender, lightly crisp shortbread with cultured butter and a little sugar around the edges.' },
  { name: 'Morning Croissant', description: 'Cultured butter, crisp golden layers.', price: '$4.00', category: 'Pastries', image: 'hero', alt: 'Butter croissants on a handmade plate', note: 'Our classic croissant: a crackly shell, a honeycomb crumb, and nothing between the layers but good butter.' },
  { name: 'Country Sourdough', description: 'Slow-fermented, with a deeply golden crust.', price: '$9.00 / loaf', category: 'Breads', image: 'bread', alt: 'Rustic sourdough loaves with scored golden crusts', note: 'An overnight fermentation gives this loaf a gently tangy crumb and the kind of crust worth tearing into.' },
  { name: 'Berry Celebration Cake', description: 'Vanilla buttercream and fresh strawberries.', price: '$42.00 / cake', category: 'Cakes', image: 'decorating', alt: 'A baker piping buttercream onto a strawberry cake', note: 'A small celebration cake dressed with vanilla buttercream and strawberries. Enquire about sizes and availability.' },
]

export const gallery: BakeryImage[] = [
  { image: 'interior', alt: 'Sunlight across the oak counter of a bakery', caption: '01 / The bake shop' },
  { image: 'decorating', alt: 'A baker finishing a strawberry cake by hand', caption: '02 / The finishing touch' },
  { image: 'bread', alt: 'Hand-scored sourdough fresh from the oven', caption: '03 / The daily bread' },
  { image: 'process', alt: 'A baker shaping dough at a floured workbench', caption: '04 / Where it starts' },
  { image: 'chocolate', alt: 'Chocolate pastries cooling on parchment', caption: '05 / From the oven' },
]

export const reviews = [
  { quote: 'The kind of croissant that leaves crumbs all over your coat. Absolutely worth it.', name: 'Maya R.', context: 'Saturday regular' },
  { quote: 'We ordered the strawberry cake for a birthday. Not a single slice made it home.', name: 'Nina L.', context: 'Celebration cake customer' },
  { quote: 'I came for a loaf of sourdough and somehow left with a whole box of pastries.', name: 'Elliot T.', context: 'Neighborhood regular' },
]
