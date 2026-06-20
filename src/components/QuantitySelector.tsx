import React from "react";
import { Plus, Minus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  max?: number;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onChange,
  max = 10
}) => {
  const handleDecrement = () => {
    if (quantity > 1) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="inline-flex items-center rounded-full bg-white border border-border/80 p-1 shadow-sm">
      <button
        onClick={handleDecrement}
        disabled={quantity <= 1}
        className="w-10 h-10 rounded-full flex items-center justify-center text-cacao hover:bg-ivory active:scale-95 disabled:opacity-30 transition-all"
        aria-label="Decrease quantity"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      
      <span className="w-10 text-center font-body text-sm font-bold text-cacao select-none">
        {quantity}
      </span>

      <button
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="w-10 h-10 rounded-full flex items-center justify-center text-cacao hover:bg-ivory active:scale-95 disabled:opacity-30 transition-all"
        aria-label="Increase quantity"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
