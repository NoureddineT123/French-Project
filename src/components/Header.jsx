export default function Header({ cartItemCount, onOpenCart }) {
  return (
    <header className="header glass-panel animate-fade-in">
      <div className="logo">
        Le Nid Délicieux
        <span className="creators-subtitle">Par Noureddine, Adam, Fatima & Youmna</span>
      </div>
      <button className="btn cart-btn-wrapper" onClick={onOpenCart}>
        Panier 🛒
        {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
      </button>
    </header>
  );
}
