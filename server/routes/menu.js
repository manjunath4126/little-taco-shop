import express from 'express';
import MenuItem from '../models/MenuItem.js';

const router = express.Router();

export const initialMenuItems = [
  {
    itemId: 'paneerTaco',
    name: 'Paneer Tikka Crunchy Tacos',
    category: 'tacos',
    price: 120,
    description: 'Crispy taco filled with charred paneer tikka, spicy crema, fresh herbs and purple cabbage.',
    image: '/images/paneer-tikka.jpg',
  },
  {
    itemId: 'chickenTaco',
    name: 'Chicken Crunchy Tacos',
    category: 'tacos',
    price: 150,
    description: 'Golden fried crispy chicken tenders tossed with zesty cilantro lime sauce and pico de gallo.',
    image: '/images/chicken.jpg',
  },
  {
    itemId: 'cheeseTaco',
    name: 'Cheese Soft Tacos',
    category: 'tacos',
    price: 130,
    description: 'Warm soft tortilla layered with melted Oaxaca cheese, guacamole, and fresh diced salsa.',
    image: '/images/cheese-soft.jpg',
  },
  {
    itemId: 'cornTaco',
    name: 'Corn Cheese Tacos',
    category: 'tacos',
    price: 120,
    description: 'Sweet char-grilled sweetcorn kernels loaded with Mexican blend melted cheese and smoky paprika.',
    image: '/images/corn-cheese.jpg',
  },
  {
    itemId: 'veggiesTaco',
    name: 'Veggies Tacos',
    category: 'tacos',
    price: 100,
    description: 'Fresh farm-picked bell peppers, onions, shredded lettuce and house secret taco seasoning.',
    image: '/images/veggies.jpg',
  },
  {
    itemId: 'grilledChicken',
    name: 'Grilled Chicken Tacos',
    category: 'tacos',
    price: 160,
    description: 'Tender fire-grilled chicken breast slices with avocado crema, cotija cheese, and fresh limes.',
    image: '/images/grilled-chicken.jpg',
  },
  {
    itemId: 'coke',
    name: 'Coke',
    category: 'drinks',
    price: 40,
    description: 'Chilled refreshing Coca-Cola served with ice and lemon slice.',
    image: '/images/coke.jpg',
  },
  {
    itemId: 'fanta',
    name: 'Fanta',
    category: 'drinks',
    price: 40,
    description: 'Icy bubbly orange Fanta with crisp citrus sweetness.',
    image: '/images/fanta.jpg',
  },
  {
    itemId: 'limca',
    name: 'Limca',
    category: 'drinks',
    price: 45,
    description: 'Crisp, fizzy lemon-lime refresher with sparkling bubbles and a fresh lime wedge.',
    image: '/images/limca.jpg',
  },
];

export const ensureMenuItemsExist = async () => {
  try {
    const count = await MenuItem.countDocuments();
    if (count === 0) {
      await MenuItem.insertMany(initialMenuItems);
      console.log('Menu items seeded successfully');
    }
  } catch (err) {
    console.error('Error seeding menu items:', err.message);
  }
};

router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find();
    if (items.length === 0) {
      return res.json(initialMenuItems);
    }
    res.json(items);
  } catch (err) {
    res.json(initialMenuItems);
  }
});

export default router;
