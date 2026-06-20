export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    name: "Meera S.",
    location: "Mumbai",
    quote: "The candle fragrance feels incredibly luxurious and calming. It burns evenly and fills my bedroom with a warm, soothing scent. My evening routine feels completely different now.",
    rating: 5,
    date: "May 2026"
  },
  {
    id: "review-2",
    name: "Ananya R.",
    location: "Delhi",
    quote: "The aura kit packaging was absolutely beautiful. I gifted it to my sister and she loved the entire ritual experience, especially the step-by-step guidance card and Palo Santo scent.",
    rating: 5,
    date: "April 2026"
  },
  {
    id: "review-3",
    name: "Kavya M.",
    location: "Bengaluru",
    quote: "The vastu decor pieces are exceptionally subtle and elegant. They don't look loud or cheap at all, just peaceful. The gemstone brass peacock statue adds a gorgeous royal charm and positive energy near my entrance.",
    rating: 5,
    date: "March 2026"
  },
  {
    id: "review-4",
    name: "Vikram K.",
    location: "Pune",
    quote: "I bought the Rose Quartz bath salts to add to my weekly self-care routine. The scent of damask rose petals combined with raw quartz crystal creates an incredibly premium spa environment at home.",
    rating: 5,
    date: "May 2026"
  }
];
