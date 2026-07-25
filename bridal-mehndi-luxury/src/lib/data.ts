export type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  image: string;
  ratio: "portrait" | "tall" | "landscape";
};

export const navItems = [
  ["Designs", "#portfolio"],
  ["Bride Stories", "#stories"],
  ["Anjali", "#atelier"],
  ["Services", "#services"],
  ["Instagram", "#instagram"],
] as const;

export const portfolio: PortfolioItem[] = [
  { id: 1, title: "Dulhan Ki Kahaani", category: "Royal Bridal", image: "/images/gallery-bridal-1.png", ratio: "tall" },
  { id: 2, title: "Arabic Bel", category: "Arabic", image: "/images/gallery-arabic-1.png", ratio: "portrait" },
  { id: 3, title: "Payal Wali Mehndi", category: "Traditional", image: "/images/gallery-feet-1.png", ratio: "landscape" },
  { id: 4, title: "Simple & Sundar", category: "Minimal", image: "/images/gallery-simple-1.png", ratio: "portrait" },
  { id: 5, title: "Gol Mandala", category: "Indo-Arabic", image: "/images/gallery-mandala-1.png", ratio: "tall" },
  { id: 6, title: "Chhoti Si Khushi", category: "Minimal", image: "/images/gallery-kids-1.png", ratio: "portrait" },
  { id: 7, title: "Shaadi Special", category: "Bridal", image: "/images/hero-mehndi.png", ratio: "landscape" },
  { id: 8, title: "Royal Rachna", category: "Royal Bridal", image: "/images/gallery-bridal-1.png", ratio: "portrait" },
];

export const categories = ["All", "Bridal", "Arabic", "Traditional", "Indo-Arabic", "Minimal", "Royal Bridal", "Destination"];

export const services = [
  { number: "01", title: "Bridal Mehndi", text: "Aapki love story, initials aur special memories ke saath custom full-hand bridal design.", note: "₹4,999 se" },
  { number: "02", title: "Engagement Mehndi", text: "Elegant, photo-ready design—modern detailing ke saath, bina extra heavy feel ke.", note: "₹5,999 se" },
  { number: "03", title: "Arabic Mehndi", text: "Bold flowers, flowing bel aur beautiful negative space for a graceful look.", note: "₹999 se" },
  { number: "04", title: "Home Service", text: "Howrah aur nearby Kolkata areas mein comfortable, hygienic VIP home service.", note: "On request" },
  { number: "05", title: "Festival Special", text: "Karwa Chauth, Eid, Diwali aur Teej ke liye quick aur sundar mehndi designs.", note: "₹499 se" },
  { number: "06", title: "Guest Mehndi Team", text: "Shaadi, sangeet aur corporate events ke liye trained artists ki dedicated team.", note: "Custom quote" },
];

export const stories = [
  {
    bride: "Priya & Rahul",
    place: "Howrah, West Bengal",
    quote: "Mujhe sirf design nahi, apni shaadi ki chhoti si kahaani haathon par chahiye thi.",
    story: "Priya ke design mein unki first meeting, wedding date aur Kolkata skyline ko tiny details mein include kiya gaya. Final look traditional bhi tha aur bilkul unke jaisa personal bhi.",
    image: "/images/hero-mehndi.png",
  },
  {
    bride: "Sana & Armaan",
    place: "Kolkata, West Bengal",
    quote: "Anjali di ne meri simple si choice ko itna classy bana diya—exactly what I wanted.",
    story: "Sana ko heavy mehndi nahi chahiye thi. Humne Arabic flowers aur open spaces ke saath ek light, elegant design create kiya jo outfit ke saath beautifully balance hua.",
    image: "/images/gallery-arabic-1.png",
  },
];

export const packages = [
  { name: "Elegant", price: "₹3,100", desc: "Simple aur modern bride ke liye", features: ["Design consultation", "Hands to mid-forearm", "Feet to ankle", "Aftercare guide"] },
  { name: "Anjali Signature", price: "₹4,999", desc: "Complete bridal mehndi experience", features: ["Custom story-based design", "Full hands & arms", "Detailed bridal feet", "Natural mehndi cones", "Personal aftercare support"], featured: true },
  { name: "Royal Bridal", price: "₹5,999", desc: "Grand aur highly detailed bridal look", features: ["Premium custom concept", "Portrait & wedding motifs", "Extended hands and feet", "Guest artist coordination"] },
];

export const faqs = [
  ["Bridal date kitne din pehle book karni chahiye?", "Wedding season mein 2–4 months pehle booking best rahegi. Agar date close hai, WhatsApp par availability zaroor check karein."],
  ["Kya home service available hai?", "Haan. Howrah aur selected Kolkata areas mein home service available hai. Distance ke according travel charge apply ho sakta hai."],
  ["Kya design customize ho sakta hai?", "Bilkul. Aap outfit, jewellery, reference photo ya apni story share karein—Anjali uske according unique design plan karengi."],
  ["Mehndi ka colour dark kaise hoga?", "Fresh natural cone use hota hai. 6–8 hours mehndi rakhna, paani avoid karna aur aftercare follow karna dark stain ke liye helpful hai."],
  ["Family aur guests ke liye bhi artists milenge?", "Haan. Guest count ke according additional artist team arrange ki ja sakti hai."],
];

export const instagram = [
  "/images/gallery-bridal-1.png",
  "/images/gallery-mandala-1.png",
  "/images/gallery-feet-1.png",
  "/images/gallery-simple-1.png",
];
