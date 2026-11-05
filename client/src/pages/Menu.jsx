import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart, ITEM_PRICES } from '../context/CartContext';
import { Check, ShoppingBag } from 'lucide-react';

const tacosList = [
  {
    id: 'paneerTaco',
    name: 'Paneer Tikka Crunchy Tacos',
    price: 120,
    image: '/images/paneer-tikka.jpg',
  },
  {
    id: 'chickenTaco',
    name: 'Chicken Crunchy Tacos',
    price: 150,
    image: '/images/chicken.jpg',
  },
  {
    id: 'cheeseTaco',
    name: 'Cheese Soft Tacos',
    price: 130,
    image: '/images/cheese-soft.jpg',
  },
  {
    id: 'cornTaco',
    name: 'Corn Cheese Tacos',
    price: 120,
    image: '/images/corn-cheese.jpg',
  },
  {
    id: 'veggiesTaco',
    name: 'Veggies Tacos',
    price: 100,
    image: '/images/veggies.jpg',
  },
  {
    id: 'grilledChicken',
    name: 'Grilled Chicken Tacos',
    price: 160,
    image: '/images/grilled-chicken.jpg',
  },
];

const drinksList = [
  {
    id: 'coke',
    name: 'Coke',
    price: 40,
    image: '/images/coke.jpg',
  },
  {
    id: 'fanta',
    name: 'Fanta',
    price: 40,
    image: '/images/fanta.jpg',
  },
  {
    id: 'limca',
    name: 'Limca',
    price: 45,
    image: '/images/limca.jpg',
  },
];

const Menu = () => {
  const { quantities, addItem, totalItemsCount, total } = useCart();
  const [addedItem, setAddedItem] = useState(null);

  const handleAdd = (id) => {
    addItem(id, 1);
    setAddedItem(id);
    setTimeout(() => {
      setAddedItem(null);
    }, 1200);
  };

  const renderCard = (item) => {
    const key = ITEM_PRICES[item.id]?.key;
    const currentQty = quantities[key] || 0;
    const isRecentlyAdded = addedItem === item.id;

    return (
      <div
        key={item.id}
        className="glow-card-hover bg-[#151619] border border-[#24262d] rounded-2xl p-4 flex flex-col justify-between transition-all duration-300"
      >
        <div>
          <div className="overflow-hidden rounded-xl bg-[#0f1012] aspect-[4/3] w-full">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = '/images/hero-tacos.jpg';
              }}
            />
          </div>

          <div className="text-center mt-4">
            <h3 className="text-white font-bold text-lg leading-snug">
              {item.name}
            </h3>
            <p className="text-[#ff7a00] font-bold text-base mt-1">
              {item.price} Rs/-
            </p>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={() => handleAdd(item.id)}
            className={`w-full py-2 px-3 rounded-lg text-sm font-semibold border transition-all duration-200 flex items-center justify-center gap-2 ${
              isRecentlyAdded
                ? 'bg-emerald-600 border-emerald-500 text-white'
                : currentQty > 0
                ? 'border-[#ff7a00] bg-[#ff7a00]/15 text-[#ff8c2b] hover:bg-[#ff7a00] hover:text-white'
                : 'border-[#ff7a00] text-[#ff7a00] hover:bg-[#ff7a00] hover:text-white'
            }`}
          >
            {isRecentlyAdded ? (
              <>
                <Check className="w-4 h-4" /> Added!
              </>
            ) : currentQty > 0 ? (
              <>Add More ({currentQty} in cart)</>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Tacos Section */}
      <section className="mb-16">
        <h2 className="text-center font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#ff7a00] mb-8 drop-shadow-[0_2px_12px_rgba(255,122,0,0.3)]">
          Our Tacos
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {tacosList.map(renderCard)}
        </div>
      </section>

      {/* Refreshing Drinks Section */}
      <section className="mb-16">
        <h2 className="text-center font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#ff7a00] mb-8 drop-shadow-[0_2px_12px_rgba(255,122,0,0.3)]">
          Refreshing Drinks
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {drinksList.map(renderCard)}
        </div>
      </section>

      {/* Sticky Cart Summary Bar when items in cart */}
      {totalItemsCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#1c140e]/95 border border-[#ff7a00]/50 backdrop-blur-md px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#ff7a00] text-white flex items-center justify-center font-bold text-sm">
              {totalItemsCount}
            </span>
            <div className="text-sm">
              <span className="text-gray-300">Total with GST: </span>
              <span className="text-[#ff7a00] font-bold text-base">{total.toFixed(2)} Rs/-</span>
            </div>
          </div>
          <Link
            to="/order"
            className="btn-orange-glow text-white font-bold text-sm px-5 py-2 rounded-full inline-flex items-center gap-1.5"
          >
            <ShoppingBag className="w-4 h-4" /> Go to Checkout
          </Link>
        </div>
      )}

    </div>
  );
};

export default Menu;
