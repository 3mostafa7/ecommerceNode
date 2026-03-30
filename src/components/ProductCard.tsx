import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "sonner";

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(wishlisted ? `${product.name} removed from wishlist` : `${product.name} added to wishlist`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Link
        to={`/products/${product.id}`}
        className="group flex flex-col"
      >
        <motion.div
          className="aspect-square overflow-hidden rounded-lg bg-secondary mb-3 relative"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <motion.div
            className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300"
          />
          {/* Wishlist heart */}
          <motion.button
            onClick={handleWishlist}
            className="absolute top-2 right-2 h-8 w-8 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${wishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
            />
          </motion.button>
        </motion.div>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-body text-sm font-medium truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground">${product.price}</p>
          </div>
          <motion.button
            onClick={handleAdd}
            className="shrink-0 h-9 w-9 flex items-center justify-center rounded-md bg-primary text-primary-foreground"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="h-4 w-4" />
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
}