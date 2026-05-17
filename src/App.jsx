import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuCard from './components/MenuCard';
import FoodDetailsModal from './components/FoodDetailsModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

const MENU_ITEMS = [
  {
    id: 1,
    name: "Bâtonnets de Cafard Croquants",
    shortDesc: "Des cafards élevés en plein air, marinés et frits à la perfection.",
    longDesc: "Une délicatesse audacieuse. Nos cafards sont nourris avec une alimentation strictement biologique, puis marinés dans un mélange secret d'épices avant d'être frits pour obtenir un croquant irrésistible. Riches en protéines et en sensations fortes, servis sur bâtonnets.",
    price: 12.50,
    image: "/cockroach sticks.jpg"
  },
  {
    id: 2,
    name: "Nouilles Chinoises Mystiques",
    shortDesc: "Des nouilles traditionnelles sautées avec des légumes et une sauce secrète.",
    longDesc: "Savourez l'authenticité de l'Orient avec nos nouilles étirées à la main. Elles sont sautées au wok à haute température avec une sélection de légumes croquants, de champignons noirs et nappées de notre sauce artisanale vieillie. Une explosion de saveurs umami.",
    price: 14.00,
    image: "/noodles.jpg"
  }
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleAddToCart = (item) => {
    // Generate a unique ID for the cart item so we can remove specific instances
    const cartId = Date.now() + Math.random();
    setCartItems(prev => [...prev, { ...item, cartId }]);
  };

  const handleRemoveFromCart = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  return (
    <div className="app-container">
      <Header 
        cartItemCount={cartItems.length} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main className="main-content">
        <Hero />
        
        <section className="menu-section">
          <h2 className="section-title animate-fade-in" style={{ animationDelay: '0.3s' }}>
            Notre Menu
          </h2>
          <div className="menu-grid">
            {MENU_ITEMS.map(item => (
              <MenuCard 
                key={item.id} 
                item={item} 
                onOpenDetails={setSelectedItem}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <FoodDetailsModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
      />
    </div>
  );
}

export default App;
