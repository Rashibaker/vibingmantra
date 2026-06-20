import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import type { CartItem as CartItemType } from "../context/CartContext";
import { ImageWithFallback } from "./ImageWithFallback";
import { QuantitySelector } from "./QuantitySelector";
import { Trash2 } from "lucide-react";

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-b border-border/60">
      
      {/* Product info and image */}
      <div className="flex items-center gap-4 flex-grow">
        {/* Product image link */}
        <Link
          to={`/product/${product.slug}`}
          className="w-20 aspect-[4/5] rounded-2xl overflow-hidden shrink-0 border border-border/40 bg-sand/10 shadow-sm"
        >
          <ImageWithFallback
            src={product.images[0]}
            alt={product.name}
            category={product.category}
            className="w-full h-full object-cover"
          />
        </Link>

        {/* Text descriptions */}
        <div className="text-left">
          <span className="text-[9px] uppercase font-bold tracking-widest text-cacao/40 block mb-0.5">
            {product.category}
          </span>
          <Link
            to={`/product/${product.slug}`}
            className="font-heading text-lg font-semibold text-cacao hover:text-rose-gold transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <span className="text-xs text-cacao/50 block mt-0.5">
            Unit Price: ₹{product.price}
          </span>
        </div>
      </div>

      {/* Control Actions (Quantity, Subtotal, Remove) */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto shrink-0">
        
        {/* Inline selector */}
        <QuantitySelector
          quantity={quantity}
          onChange={(newVal) => updateQuantity(product.id, newVal)}
        />

        {/* Calculated price */}
        <div className="text-right min-w-[70px]">
          <span className="font-body text-sm font-bold text-cacao">
            ₹{product.price * quantity}
          </span>
        </div>

        {/* Trash trigger */}
        <button
          onClick={() => removeItem(product.id)}
          className="p-2 text-cacao/40 hover:text-clay hover:bg-clay/5 rounded-full transition-all duration-200"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>

      </div>

    </div>
  );
};
