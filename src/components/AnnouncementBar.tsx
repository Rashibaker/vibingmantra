import React from "react";

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-cacao text-ivory text-xs md:text-sm py-2 text-center tracking-wide font-medium relative z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
        <span>Free shipping on ritual boxes above ₹1499 • New Moon Kits now available</span>
      </div>
    </div>
  );
};
