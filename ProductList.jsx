import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const CATEGORIES = [
  {
    name: 'نباتات منقية للهواء',
    plants: [
      { id: 'a1', name: 'سنسفيريا', price: 12, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=500' },
      { id: 'a2', name: 'زنبق السلام', price: 18, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=500' },
      { id: 'a3', name: 'نبات العنكبوت', price: 10, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=500' },
      { id: 'a4', name: 'بوتس ذهبي', price: 9, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500' },
      { id: 'a5', name: 'أغلاونيما', price: 20, image: 'https://images.unsplash.com/photo-1600411831729-4357f1f2d9b8?w=500' },
      { id: 'a6', name: 'دراسينيا', price: 22, image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=500' },
    ],
  },
  {
    name: 'نباتات عطرية',
    plants: [
      { id: 'h1', name: 'نعناع طازج', price: 6, image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=500' },
      { id: 'h2', name: 'إكليل الجبل', price: 8, image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=500' },
      { id: 'h3', name: 'ريحان حلو', price: 7, image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=500' },
      { id: 'h4', name: 'لافندر', price: 14, image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=500' },
      { id: 'h5', name: 'زعتر بري', price: 7, image: 'https://images.unsplash.com/photo-1509423350716-9f20460e64f2?w=500' },
      { id: 'h6', name: 'ميرامية', price: 8, image: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=500' },
    ],
  },
  {
    name: 'عصاريات وصباريات',
    plants: [
      { id: 's1', name: 'ألوي فيرا', price: 11, image: 'https://images.unsplash.com/photo-1509423350716-9f20460e64f2?w=500' },
      { id: 's2', name: 'إيشيفيريا', price: 9, image: 'https://images.unsplash.com/photo-1509223197845-458d87318791?w=500' },
      { id: 's3', name: 'هاوورثيا', price: 10, image: 'https://images.unsplash.com/photo-1459411552884-841db9b35d2a?w=500' },
      { id: 's4', name: 'سيدوم', price: 8, image: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=500' },
      { id: 's5', name: 'كالانشو', price: 12, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500' },
      { id: 's6', name: 'صبار كروي', price: 13, image: 'https://images.unsplash.com/photo-1509587584826-7934a0626f64?w=500' },
    ],
  },
];

export default function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isAdded = (id) => cartItems.some((item) => item.id === id);

  return (
    <div>
      <nav className="navbar">
        <strong>حديقة الفردوس</strong>
        <div className="nav-links">
          <button onClick={() => onNavigate('landing')}>الرئيسية</button>
          <button onClick={() => onNavigate('products')}>النباتات</button>
          <button onClick={() => onNavigate('cart')}>العربة ({totalCount})</button>
        </div>
      </nav>

      {CATEGORIES.map((category) => (
        <section key={category.name}>
          <h2 style={{ padding: '1.25rem 2rem 0' }}>{category.name}</h2>
          <div className="grid">
            {category.plants.map((plant) => {
              const added = isAdded(plant.id);
              return (
                <div className="card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>
                  <button
                    className="btn-primary"
                    disabled={added}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {added ? 'تمت الإضافة' : 'أضف إلى العربة'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
