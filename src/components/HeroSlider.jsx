import { useState, useEffect } from "react";

// Import images
import img1 from "../assets/images/Special_1.png";
import img2 from "../assets/images/Special_2.png";
import img3 from "../assets/images/MilkShake.png";
import img4 from "../assets/images/Popsicle.png";
import img5 from "../assets/images/Special_3.png";

// Import videos
import video1 from "../assets/videos/chocolate.mp4";
import video2 from "../assets/videos/caramel.mp4";
import video3 from "../assets/videos/milkshake.mp4";
import video4 from "../assets/videos/popsicles.mp4";
import video5 from "../assets/videos/blueberries.mp4";

// Slides data
const slides = [
  {
    img: img2,
    video: video1, // chocolate.mp4
    bg: "bg-[radial-gradient(circle_at_center,_#4B2E83,_#D6D1BB)]", // fallback (no video)
    height: "h-[320px] md:h-[400px] lg:h-[420px]",
    title: "Choco Dipped Indulgence",
    description:
      "A crispy wafer bowl, generously dipped in rich chocolate and filled with our decadent chocolate ice cream. Topped with a swirl of chocolate drizzle, it’s a double-choco dream come true.",
    extra: "Perfect for serious chocoholics craving texture and bold flavor.",
  },
  {
    img: img1,
    video: video2, // caramel.mp4
    bg: "bg-[radial-gradient(circle_at_center,_#E4AC65,_#D6D1BB)]", // fallback (no video)
    height: "h-[370px] md:h-[400px] lg:h-[450px]",
    title: "Vanilla Caramel Bliss",
    description:
      "This special features creamy vanilla ice cream cradled in a crispy wafer bowl, drizzled with luscious chocolate and caramel sauce. A sweet harmony of flavor and crunch in every bite.",
    extra: "Great for those who love balance between rich and smooth.",
  },
  {
    img: img3,
    video: video3, // milkshake.mp4
    bg: "bg-[radial-gradient(circle_at_center,_#4B2E83,_#D6D1BB)]", // fallback (no video)
    height: "h-[370px] md:h-[400px] lg:h-[450px]",
    title: "Chill with a Milkshake",
    description:
      "Cool down with our thick, creamy milkshakes — blended to perfection with real ingredients and just the right amount of sweetness. It’s a dessert and a drink in one delightful glass.",
    extra:
      "Available in classic and seasonal flavors, topped with whipped cream and love.",
  },
  {
    img: img4,
    video: video4, // popsicles.mp4
    bg: "bg-[radial-gradient(circle_at_center,_#4B2E83,_#D6D1BB)]", // fallback (no video)
    height: "h-[340px] md:h-[400px] lg:h-[450px]",
    title: "Choco Popsicle Delight",
    description:
      "Cool off with our creamy chocolate popsicles, perfectly frozen for a refreshing bite. A smooth blend of rich cocoa and sweet cream on a stick — simple yet irresistible.",
    extra: "Ideal for hot days and quick chocolate cravings, anytime, anywhere.",
  },

  {
    img: img5,
    video: video5, // blueberries.mp4
    height: "h-[350px] md:h-[400px] lg:h-[450px]",
    title: "Blueberry Milkshake Magic",
    description:
      "A refreshing burst of blueberry blended into a creamy milkshake. Sweet, tangy, and smooth — it’s the perfect escape into fruity indulgence.",
    extra: "Crafted for berry lovers and perfect for cooling off on a sunny day.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [animKey, setAnimKey] = useState(0);

const goToSlide = (index) => {
  if (index !== current) {
    setCurrent(index);
    setAnimKey(prev => prev + 1);
  }
};

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (current + 1) % slides.length;
      goToSlide(nextIndex);
    }, 6000);
    return () => clearInterval(interval);
  }, [current]);

  const slide = slides[current];

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        {slide.video ? (
          <video
            key={animKey}
            src={slide.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover animate-revealIn"
          />
        ) : (
          <div className={`w-full h-full ${slide.bg}`} />
        )}
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content Side-by-Side */}
      <div className="relative z-20 flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto px-6 md:px-12">
        {/* Left Side: Text */}
        <div className="max-w-xl text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow animate-revealIn">
            {slide.title}
          </h2>
          <p className="text-base md:text-lg mb-4 drop-shadow animate-revealIn">
            {slide.description}
          </p>
          <p className="text-sm md:text-base italic mb-6 drop-shadow-md animate-revealIn">
            {slide.extra}
          </p>
          <button className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl shadow-lg transition">
            Order Now
          </button>
        </div>

        {/* Right Side: Main Image */}
        <div className="flex justify-center mt-8 md:mt-0">
          <img
            src={slide.img}
            alt={`Slide ${current + 1}`}
            className={`object-contain ${slide.height} transition-all duration-500`}
          />
        </div>
      </div>

      {/* Thumbnails */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-30">
        {slides.map((item, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="relative group h-12 w-12 md:h-14 md:w-14 overflow-hidden  p-1  
              transition-all duration-300"
          >
            <img
              src={item.img}
              alt={`Thumb ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Line draw hover effect */}
            <span
              className={`absolute bottom-0 left-0 w-full h-[2px] bg-white transition-transform duration-300 origin-left
                ${index === current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
            ></span>
          </button>
        ))}
      </div>

    </section>
  );
}
