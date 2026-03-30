import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "" });

  if (items.length === 0) {
    return (
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container py-20 text-center">
        <h1 className="font-display text-3xl font-semibold mb-2">Nothing to checkout</h1>
        <Link to="/products" className="text-sm text-primary hover:underline">Continue shopping</Link>
      </motion.section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.phone) {
      toast.error("Please fill all fields");
      return;
    }
    clearCart();
    toast.success("Order placed successfully!");
    navigate("/");
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const fields = [
    { label: "Full Name", field: "name", type: "text", placeholder: "John Doe" },
    { label: "Email", field: "email", type: "email", placeholder: "john@example.com" },
    { label: "Address", field: "address", type: "text", placeholder: "123 Main St, City" },
    { label: "Phone", field: "phone", type: "tel", placeholder: "+1 (555) 000-0000" },
  ];

  return (
    <section className="container py-12 md:py-20 max-w-2xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl md:text-4xl font-semibold mb-10"
      >
        Checkout
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-lg border bg-card p-6 mb-8"
      >
        <h2 className="font-display text-lg font-semibold mb-4">Order Summary</h2>
        {items.map(({ product, quantity }, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            className="flex justify-between text-sm py-2 border-b last:border-0"
          >
            <span className="text-muted-foreground">{product.name} × {quantity}</span>
            <span className="font-medium">${(product.price * quantity).toFixed(2)}</span>
          </motion.div>
        ))}
        <div className="flex justify-between font-semibold mt-4 pt-2 border-t">
          <span>Total</span><span>${totalPrice.toFixed(2)}</span>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((f, i) => (
          <motion.div
            key={f.field}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08 }}
          >
            <label className="block text-sm font-medium mb-1.5">{f.label}</label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.field as keyof typeof form]}
              onChange={update(f.field)}
              className="w-full rounded-md border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-shadow"
            />
          </motion.div>
        ))}
        <motion.button
          type="submit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.01, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-primary text-primary-foreground px-8 py-3 rounded-md text-sm font-medium hover:opacity-90 transition-all mt-2"
        >
          Place Order
        </motion.button>
      </form>
    </section>
  );
}
