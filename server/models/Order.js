import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    paneerTaco_qty: {
      type: Number,
      default: 0,
    },
    chickenTaco_qty: {
      type: Number,
      default: 0,
    },
    cheeseTaco_qty: {
      type: Number,
      default: 0,
    },
    cornTaco_qty: {
      type: Number,
      default: 0,
    },
    veggiesTaco_qty: {
      type: Number,
      default: 0,
    },
    grilledChicken_qty: {
      type: Number,
      default: 0,
    },
    coke_qty: {
      type: Number,
      default: 0,
    },
    fanta_qty: {
      type: Number,
      default: 0,
    },
    limca_qty: {
      type: Number,
      default: 0,
    },
    subtotal: {
      type: Number,
      required: true,
    },
    gst: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
