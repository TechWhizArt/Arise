import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { API_URL, formatPrice, imageSrc } from "../../data/utils";
import "../../styles/cart.css";

const FREE_SHIPPING_AT = 1999; // change to your own threshold

export default function SideCart({ onCheckout }) {
    const { items, addItem, removeItem, setQty, subtotal, isOpen, closeCart } =
        useCart();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/api/products`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => setProducts(Array.isArray(data) ? data : []))
            .catch((err) => console.error("Could not load trending:", err));
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => e.key === "Escape" && closeCart();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [isOpen, closeCart]);

    const remaining = Math.max(FREE_SHIPPING_AT - subtotal, 0);
    const progress = Math.min((subtotal / FREE_SHIPPING_AT) * 100, 100);
    const inCart = new Set(items.map((i) => i.id));
    const trending = products.filter((p) => !inCart.has(p.id)).slice(0, 10);

    return (
        <>
            <div
                className={`cart-overlay ${isOpen ? "open" : ""}`}
                onClick={closeCart}
            />
            <aside
                className={`cart-drawer ${isOpen ? "open" : ""}`}
                role="dialog"
                aria-modal="true"
                aria-label="Cart"
            >
                <header className="cart-header">
                    <h2>Cart</h2>
                    <button className="cart-close" onClick={closeCart} aria-label="Close">
                        ×
                    </button>
                </header>

                <div className="cart-shipping">
                    <p>
                        {remaining > 0
                            ? `Spend ${formatPrice(remaining)} more and get free shipping!`
                            : "You've got free shipping!"}
                    </p>
                    <div className="cart-bar">
                        <div style={{ width: `${progress}%` }} />
                    </div>
                </div>

                <div className="cart-body">
                    {items.length === 0 && <p className="cart-empty">Your cart is empty.</p>}

                    {items.map((item) => (
                        <div className="cart-item" key={item.key}>
                            <Thumb url={item.imageUrl} name={item.name} />
                            <div>
                                <h3>{item.name}</h3>
                                <p>{formatPrice(item.price)}</p>
                                {item.variant && <p className="cart-variant">{item.variant}</p>}
                                <div className="cart-actions">
                                    <div className="cart-qty">
                                        <button
                                            onClick={() => setQty(item.key, item.qty - 1)}
                                            aria-label="Decrease quantity"
                                        >
                                            −
                                        </button>
                                        <span>{item.qty}</span>
                                        <button
                                            onClick={() => setQty(item.key, item.qty + 1)}
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button className="cart-link" onClick={() => removeItem(item.key)}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {trending.length > 0 && (
                        <section className="cart-trending">
                            <h4>Trending</h4>
                            <div className="cart-scroll">
                                {trending.map((p) => (
                                    <div className="cart-card" key={p.id}>
                                        <div className="cart-card-img">
                                            <Thumb url={p.imageUrl} name={p.name} />
                                            <button onClick={() => addItem(p)} aria-label={`Add ${p.name}`}>
                                                +
                                            </button>
                                        </div>
                                        <p>{p.name}</p>
                                        <p>{formatPrice(p.price)}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <footer className="cart-footer">
                    <p>Taxes and shipping calculated at checkout</p>
                    <button
                        className="cart-checkout"
                        disabled={items.length === 0}
                        onClick={() => onCheckout?.(items)}
                    >
                        Checkout | {formatPrice(subtotal)}
                    </button>
                </footer>
            </aside>
        </>
    );
}

function Thumb({ url, name }) {
    const src = imageSrc(url);
    return src ? (
        <img className="cart-thumb" src={src} alt={name} />
    ) : (
        <div className="cart-thumb cart-noimg">No image</div>
    );
}
