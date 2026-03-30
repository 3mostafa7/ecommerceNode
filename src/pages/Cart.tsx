import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container py-20 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        >
          <ShoppingBag className="h-16 w-16 text-muted-foreground/40 mx-auto mb-6" />
        </motion.div>
        <h1 className="font-display text-3xl font-semibold mb-2">Your cart is empty</h1>
        <p className="text-sm text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
        <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
          <Link to="/products" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
            Continue Shopping
          </Link>
        </motion.div>
      </motion.section>
    );
  }

  return (
    <section className="container py-12 md:py-20">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl md:text-4xl font-semibold mb-10"
      >
        Shopping Cart
      </motion.h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map(({ product, quantity }) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 p-4 rounded-lg bg-card border"
              >
                <Link to={`/products/${product.id}`} className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-md overflow-hidden bg-secondary">
                  <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/products/${product.id}`} className="font-body text-sm font-medium hover:underline">{product.name}</Link>
                      <p className="text-sm text-muted-foreground">${product.price}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.8 }}
                      onClick={() => removeFromCart(product.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </motion.button>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="h-8 w-8 rounded-md border flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Minus className="h-3 w-3" />
                    </motion.button>
                    <motion.span
                      key={quantity}
                      initial={{ scale: 1.3 }}
                      animate={{ scale: 1 }}
                      className="w-8 text-center text-sm font-medium"
                    >
                      {quantity}
                    </motion.span>
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="h-8 w-8 rounded-md border flex items-center justify-center hover:bg-secondary transition-colors"
                    >
                      <Plus className="h-3 w-3" />
                    </motion.button>
                    <motion.span
                      key={`price-${quantity}`}
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: 1 }}
                      className="ml-auto text-sm font-medium"
                    >
                      ${product.price * quantity}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-1"
        >
          <div className="rounded-lg border bg-card p-6 sticky top-24">
            <h2 className="font-display text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span><span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span><span>Free</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between font-semibold mb-6">
              <span>Total</span>
              <motion.span key={totalPrice} initial={{ scale: 1.2 }} animate={{ scale: 1 }}>
                ${totalPrice.toFixed(2)}
              </motion.span>
            </div>
            <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/checkout"
                className="block w-full bg-primary text-primary-foreground text-center px-8 py-3 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
