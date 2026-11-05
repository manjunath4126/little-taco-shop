import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// Seed initial orders matching user's reference screenshots if empty
export const ensureSampleOrdersExist = async () => {
  try {
    const count = await Order.countDocuments();
    if (count === 0) {
      const sampleOrders = [
        {
          name: 'sunny',
          phone: '+91 987654334',
          address: 'amma mens pg',
          paneerTaco_qty: 0,
          chickenTaco_qty: 0,
          cheeseTaco_qty: 0,
          cornTaco_qty: 0,
          veggiesTaco_qty: 0,
          grilledChicken_qty: 0,
          coke_qty: 0,
          fanta_qty: 0,
          limca_qty: 1,
          subtotal: 45.0,
          gst: 8.1,
          totalPrice: 53.1,
          createdAt: new Date(Date.now() - 3600000 * 3),
        },
        {
          name: 'siddu',
          phone: '+91 9876543201',
          address: 'kukatpally',
          paneerTaco_qty: 0,
          chickenTaco_qty: 0,
          cheeseTaco_qty: 1,
          cornTaco_qty: 0,
          veggiesTaco_qty: 0,
          grilledChicken_qty: 0,
          coke_qty: 0,
          fanta_qty: 0,
          limca_qty: 1,
          subtotal: 175.0,
          gst: 31.5,
          totalPrice: 206.5,
          createdAt: new Date(Date.now() - 3600000 * 2),
        },
        {
          name: 'Manjunath Matam',
          phone: '+917670969278',
          address: '3 rd road',
          paneerTaco_qty: 5,
          chickenTaco_qty: 0,
          cheeseTaco_qty: 0,
          cornTaco_qty: 0,
          veggiesTaco_qty: 0,
          grilledChicken_qty: 0,
          coke_qty: 0,
          fanta_qty: 1,
          limca_qty: 0,
          subtotal: 640.0,
          gst: 115.2,
          totalPrice: 755.2,
          createdAt: new Date(Date.now() - 3600000),
        },
      ];
      await Order.insertMany(sampleOrders);
      console.log('Sample reference orders seeded successfully');
    }
  } catch (err) {
    console.error('Error seeding orders:', err.message);
  }
};

// GET all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: 1 });
    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// GET stats (total revenue, count, etc)
router.get('/stats', async (req, res) => {
  try {
    const orders = await Order.find();
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);
    res.json({
      totalOrders,
      totalRevenue: Number(totalRevenue.toFixed(2)),
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

// POST new order
router.post('/', async (req, res) => {
  try {
    const {
      name,
      phone,
      address,
      paneerTaco_qty = 0,
      chickenTaco_qty = 0,
      cheeseTaco_qty = 0,
      cornTaco_qty = 0,
      veggiesTaco_qty = 0,
      grilledChicken_qty = 0,
      coke_qty = 0,
      fanta_qty = 0,
      limca_qty = 0,
    } = req.body;

    if (!name || !phone || !address) {
      return res.status(400).json({ message: 'Name, phone and delivery address are required' });
    }

    // Pricing calculation
    const prices = {
      paneerTaco: 120,
      chickenTaco: 150,
      cheeseTaco: 130,
      cornTaco: 120,
      veggiesTaco: 100,
      grilledChicken: 160,
      coke: 40,
      fanta: 40,
      limca: 45,
    };

    const subtotal =
      (Number(paneerTaco_qty) || 0) * prices.paneerTaco +
      (Number(chickenTaco_qty) || 0) * prices.chickenTaco +
      (Number(cheeseTaco_qty) || 0) * prices.cheeseTaco +
      (Number(cornTaco_qty) || 0) * prices.cornTaco +
      (Number(veggiesTaco_qty) || 0) * prices.veggiesTaco +
      (Number(grilledChicken_qty) || 0) * prices.grilledChicken +
      (Number(coke_qty) || 0) * prices.coke +
      (Number(fanta_qty) || 0) * prices.fanta +
      (Number(limca_qty) || 0) * prices.limca;

    if (subtotal <= 0) {
      return res.status(400).json({ message: 'Please select at least one item to place an order' });
    }

    const gst = Number((subtotal * 0.18).toFixed(2));
    const totalPrice = Number((subtotal + gst).toFixed(2));

    const newOrder = new Order({
      name,
      phone,
      address,
      paneerTaco_qty: Number(paneerTaco_qty) || 0,
      chickenTaco_qty: Number(chickenTaco_qty) || 0,
      cheeseTaco_qty: Number(cheeseTaco_qty) || 0,
      cornTaco_qty: Number(cornTaco_qty) || 0,
      veggiesTaco_qty: Number(veggiesTaco_qty) || 0,
      grilledChicken_qty: Number(grilledChicken_qty) || 0,
      coke_qty: Number(coke_qty) || 0,
      fanta_qty: Number(fanta_qty) || 0,
      limca_qty: Number(limca_qty) || 0,
      subtotal,
      gst,
      totalPrice,
    });

    const saved = await newOrder.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error placing order:', err);
    res.status(500).json({ message: 'Failed to place order' });
  }
});

// DELETE order (admin)
router.delete('/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete order' });
  }
});

export default router;
