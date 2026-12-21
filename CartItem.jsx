import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

export default function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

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

      <div style={{ padding: '1.5rem 2rem' }}>
        <h2>إجمالي العربة: ${totalAmount.toFixed(2)}</h2>

        {items.length === 0 ? (
          <p style={{ marginTop: '1rem' }}>العربة فارغة حالياً.</p>
        ) : (
          <div className="grid" style={{ paddingInline: 0 }}>
            {items.map((item) => (
              <div className="card" key={item.id}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p>سعر الوحدة: ${item.price}</p>
                <p>الإجمالي: ${(item.price * item.quantity).toFixed(2)}</p>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    className="btn-primary"
                    onClick={() => dispatch(updateQuantity({ id: item.id, amount: -1 }))}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="btn-primary"
                    onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}
                  >
                    +
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button className="btn-primary" onClick={() => onNavigate('products')}>
            استمر في التسوق
          </button>
          <button className="btn-primary" onClick={() => setCheckoutMsg('قريباً')}>
            إنهاء الشراء
          </button>
        </div>

        {checkoutMsg && <p style={{ marginTop: '1rem' }}>{checkoutMsg}</p>}
      </div>
    </div>
  );
}
