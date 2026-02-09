import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);

  // Fetch menu items from Supabase on component mount
  useEffect(() => {
    fetchMenuItems();
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const fetchMenuItems = async () => {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*');
      
      if (error) throw error;
      setMenuItems(data || []);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    }
  };

  const handleSignIn = async () => {
    // Implement sign in with Google or Email
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
    if (error) console.error('Error signing in:', error);
  };

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Error signing out:', error);
    setUser(null);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, delta) => {
    setCart(cart.map(item =>
      item.id === itemId
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateGST = () => {
    return calculateSubtotal() * 0.05;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateGST();
  };

  const handleCheckout = async () => {
    if (!user) {
      alert('Please sign in to place an order');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('orders')
        .insert([
          {
            user_id: user.id,
            items: cart,
            subtotal: calculateSubtotal(),
            gst: calculateGST(),
            total: calculateTotal(),
            status: 'pending'
          }
        ]);

      if (error) throw error;
      
      alert('Order placed successfully!');
      setCart([]);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  // Default menu items (fallback if Supabase is not set up yet)
  const defaultMenuItems = [
    {
      id: 1,
      name: 'Madurai Chicken Chettinad',
      description: 'Authentic village style chicken slow-cooked with 18 roasted spices.',
      price: 280,
      category: 'Signature Curries',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuqD1iRTpwT1hH22NGHklvpd6CKKS_JDSpYOvekIVgi4nUNWejuT6opzMRD1WImUdXC0q5t3ZVwWxnCuxjwn89XlLEtBeqFg25QlxZyi1Z0mBLc2VxCDwU2O0cDLh9sV-iL3JMnP_HPp-09bN1lM8dWoqCsvjRU2nFQTq4MmouhIXzRObpRXRd0Cd0RPCC-Mjv3EOQ6hqbd9z45IyMDMjbg61ghonQZ87lfUA4tykKdrzgsdtlawXPGPL8YFIVCD8BP8hgJ6XUBZU',
      tag: 'Spicy'
    },
    {
      id: 2,
      name: 'Classic Mutton Chukka',
      description: 'Tender pieces of mutton pan-fried with caramelized onions and pepper.',
      price: 320,
      category: 'Signature Curries',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDgBKu33vs1ofBUcBRQbktOo_qCPIfWNn-xxUGELIA7FEQ7fJAqJQB973uR3MS58hX8bIJfs_MiMcpxlmnYsfp8i53tr7lmJIl3zIuDAY3z-5eAd3Eb7_4znRNVqJoiUJYPGlJq0tOVgKu-EZSuckIn6jNL9Pe4ziiszJcekqXzOtthYU2TMX7zdQCbFcAQpa9iWFevIDOMTXMmGcf2QsrOrnS1CBGyl-8lQpOqxEBpeqRO1rzXcmkhfpEs5lgTITP_wb-ALn3gx0',
      tag: 'Bestseller'
    },
    {
      id: 3,
      name: 'Charcoal Grilled Tandoori',
      description: 'Half chicken marinated in special Pandiyan yogurt sauce.',
      price: 240,
      category: 'Grilled Meats',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYuiTKHUOao_qFtruNbd4sEH6gPnWJ6vRG8sfo1ylmMcAGmkWo3MuJ_BTfZurf5IOVE3jXZdkA0hPoNYDdI52b9ZNqdGVujp6BnW32hICNolPm9rGXjMEQHhvpxah3wxsylkLXMsyKeH4Jr5T_RPTC8diLxUYDHx4pogybucztUYklYxOsrGVVAHUF37iTiMympFgd_yGsE9jZAtxR2-xl6j4WG6BaXr3KJndpdeNKl_CirsqRR4Ex9ya2jz-KXj8A9xlfBuoBmE',
      tag: null
    },
    {
      id: 4,
      name: 'Paneer Tikka Grill',
      description: 'Malai paneer cubes with roasted peppers and onions.',
      price: 190,
      category: 'Grilled Meats',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcN6__Yvh8z_S6IIpDPckXkLWuUA_surk7sg8qhXhuuWtc3k92T3elduBF4-6bqIRVJsnhIQbpyyB2dtYXiBemUWOQrMyTMxJJdVZLix2DESl_V8EfyptdsCF1t7oN2yLSLEkcbHaf9W2yr2NJKSsIW2s06HVAmH8RbTV9XwG9kQAvha6_i3TbQzI2cXnFkU4QlPNPeB5rctYRrqxdAy4bHfGWocDsQc3-8ZEIHJ4baBpZ6Ol8rqPBZ1G1oTAd4z5Ocx0xRkUCYfw',
      tag: null
    }
  ];

  const displayItems = menuItems.length > 0 ? menuItems : defaultMenuItems;

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-heritage-maroon/10 dark:border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg text-white">
              <span className="material-symbols-outlined text-2xl">restaurant</span>
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight tracking-tight text-heritage-maroon dark:text-primary">
                Madurai Pandiyan
              </h1>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">
                Heritage Flavors • DLF IT Park
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                search
              </span>
              <input
                className="w-full bg-slate-100 dark:bg-white/5 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20"
                placeholder="Search for Mutton Chukka, Chettinad, Grill..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {user ? (
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined">account_circle</span>
                <span className="text-sm font-semibold">Sign Out</span>
              </button>
            ) : (
              <button
                onClick={handleSignIn}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined">account_circle</span>
                <span className="text-sm font-semibold">Sign In</span>
              </button>
            )}
            
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-white/10"></div>
            
            <button className="bg-primary text-white p-2 rounded-full flex items-center justify-center relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 h-2 w-2 bg-heritage-gold rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
        {/* Left Column: Menu Content */}
        <div className="flex-1 space-y-10">
          {/* Hero Promo Section */}
          <section className="relative rounded-3xl overflow-hidden bg-heritage-maroon h-[240px] flex items-center group">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC2EEwAI3sKGSBq8IgRefwPortc_jGnpXyYUecMDGQ22AogSIEXqxbjznzmxc4_wdEHF3k92lqnJIjYCXHLQqz_5YlYUmg3TuRxGEu_dsYlPV67O7lUX4dHYe37NdcIt4hfwN9kHQAgG3H-Ppl1JwfCR2Ns_mEo4O19r6K32AqGcsklDYaGcwnp3oN8boqc3RudHX3tz5UFdMmfQmQ65WrKSKG-z_QsDN66jUMMDKkrBAEl9OW2z9qzqmmURtu-OkczVpm5KNdy-7s')"
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-heritage-maroon via-heritage-maroon/60 to-transparent"></div>
            <div className="relative z-10 px-10 max-w-md">
              <span className="bg-heritage-gold text-heritage-maroon text-[10px] font-bold px-2 py-1 rounded uppercase mb-4 inline-block">
                Flash Deal
              </span>
              <h2 className="text-3xl font-bold text-white mb-2 leading-tight">
                Authentic Madurai Biryani Combo
              </h2>
              <p className="text-white/80 text-sm mb-6">
                Traditional Seeraga Samba Biryani with Mutton Chukka and Raita. Perfect for your lunch break.
              </p>
              <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-bold text-sm transition-all shadow-lg shadow-primary/20">
                Add for ₹349
              </button>
            </div>
          </section>

          {/* Menu Category Navigation */}
          <nav className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            <button className="flex-shrink-0 bg-primary text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-md shadow-primary/20">
              All Items
            </button>
            <button className="flex-shrink-0 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 dark:text-slate-300 hover:border-primary transition-all">
              Signature Curries
            </button>
            <button className="flex-shrink-0 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 dark:text-slate-300 hover:border-primary transition-all">
              Grilled Meats
            </button>
            <button className="flex-shrink-0 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 dark:text-slate-300 hover:border-primary transition-all">
              Tiffin Specials
            </button>
            <button className="flex-shrink-0 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 px-6 py-3 rounded-2xl font-bold text-sm text-slate-600 dark:text-slate-300 hover:border-primary transition-all">
              Parotta & Breads
            </button>
          </nav>

          {/* Menu Section: Signature Curries */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-heritage-maroon dark:text-primary flex items-center gap-2">
                Signature Curries
                <span className="material-symbols-outlined text-heritage-gold">stars</span>
              </h3>
              <a className="text-sm font-bold text-primary hover:underline" href="#">
                View All
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayItems
                .filter(item => item.category === 'Signature Curries')
                .map(item => (
                  <FoodCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
            </div>
          </section>

          {/* Menu Section: Grilled Meats */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-heritage-maroon dark:text-primary flex items-center gap-2">
                Grilled Meats
                <span className="material-symbols-outlined text-orange-400">local_fire_department</span>
              </h3>
              <a className="text-sm font-bold text-primary hover:underline" href="#">
                View All
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayItems
                .filter(item => item.category === 'Grilled Meats')
                .map(item => (
                  <FoodCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
            </div>
          </section>
        </div>

        {/* Right Column: Persistent Order Tray */}
        <aside className="w-[380px]">
          <div className="sticky top-20 h-[calc(100vh-80px)] flex flex-col bg-white dark:bg-background-dark border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl dark:shadow-none p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">shopping_bag</span>
                <h3 className="text-xl font-bold">Order Tray</h3>
              </div>
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
              </span>
            </div>

            {/* Order Items List */}
            <div className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center text-slate-400 py-12">
                  <span className="material-symbols-outlined text-6xl mb-4">shopping_bag</span>
                  <p>Your cart is empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onRemove={removeFromCart}
                    onUpdateQuantity={updateQuantity}
                  />
                ))
              )}
            </div>

            {/* Order Summary */}
            {cart.length > 0 && (
              <>
                <div className="border-t border-dashed border-slate-200 dark:border-white/10 pt-6 mt-6 space-y-3">
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      ₹{calculateSubtotal().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>GST (5%)</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      ₹{calculateGST().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-white/5">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-2xl text-primary">
                      ₹{calculateTotal().toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest justify-center">
                    <span className="material-symbols-outlined text-xs">schedule</span>
                    Estimated Prep Time: 20-25 Mins
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all active:scale-[0.98]"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 dark:border-white/10 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-heritage-maroon/5 dark:bg-white/5 flex items-center justify-center text-heritage-maroon dark:text-primary">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div>
              <h6 className="font-bold text-sm">DLF IT Park Branch</h6>
              <p className="text-xs text-slate-500">Ramapuram, Chennai - 600089</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-heritage-maroon/5 dark:bg-white/5 flex items-center justify-center text-heritage-maroon dark:text-primary">
              <span className="material-symbols-outlined">phone_in_talk</span>
            </div>
            <div>
              <h6 className="font-bold text-sm">Order Support</h6>
              <p className="text-xs text-slate-500">+91 44 2345 6789</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-heritage-maroon/5 dark:bg-white/5 flex items-center justify-center text-heritage-maroon dark:text-primary">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <div>
              <h6 className="font-bold text-sm">Safety First</h6>
              <p className="text-xs text-slate-500">FSSAI Certified Kitchen</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// FoodCard Component
function FoodCard({ item, onAddToCart }) {
  return (
    <div className="bg-white dark:bg-white/5 p-4 rounded-3xl border border-slate-100 dark:border-white/10 flex gap-4 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all group">
      <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={item.image}
          alt={item.name}
        />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
            {item.tag && (
              <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                item.tag === 'Spicy' 
                  ? 'bg-red-100 text-red-600'
                  : 'bg-primary/10 text-primary'
              }`}>
                {item.tag}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            {item.description}
          </p>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-heritage-maroon dark:text-slate-100">
            ₹{item.price}
          </span>
          <button
            onClick={() => onAddToCart(item)}
            className="bg-primary/10 hover:bg-primary text-primary hover:text-white p-2 rounded-xl transition-colors"
          >
            <span className="material-symbols-outlined">add</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// CartItem Component
function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <div className="flex gap-4">
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        {item.image ? (
          <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
        ) : (
          <div className="w-full h-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
            <span className="material-symbols-outlined text-slate-300">flatware</span>
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="flex justify-between">
          <h5 className="font-bold text-sm">{item.name}</h5>
          <button
            onClick={() => onRemove(item.id)}
            className="text-slate-400 hover:text-red-500"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center bg-slate-100 dark:bg-white/5 rounded-lg px-2 py-1 gap-3">
            <button
              onClick={() => onUpdateQuantity(item.id, -1)}
              className="text-slate-500 hover:text-primary"
            >
              <span className="material-symbols-outlined text-sm">remove</span>
            </button>
            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.id, 1)}
              className="text-slate-500 hover:text-primary"
            >
              <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          <span className="font-bold text-sm">₹{item.price * item.quantity}</span>
        </div>
      </div>
    </div>
  );
}

export default App;
