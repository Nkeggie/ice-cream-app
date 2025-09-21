import img1 from "../assets/images/chocolate-sundae.jpeg"
import img2 from "../assets/images/strawberry-shake.jpeg"
import img3 from "../assets/images/croissant.jpeg"

import { motion } from "framer-motion";
const featuredItems = [
  {
    name: "Choco Fudge Sundae",
    image: img1,
    description: "An absolute indulgence for chocolate lovers! This decadent sundae features a generous scoop of our rich, creamy chocolate ice cream, drenched in a river of warm, gooey hot fudge. It’s a pure, unadulterated chocolate dream come true, finished with a final flourish of whipped cream and a cherry on top."
  },
  {
    name: "Strawberry Dream Shake",
    image: img2,
    description: "A velvety blend of fresh, sun-ripened strawberries and our classic vanilla ice cream. This shake is a perfect harmony of sweet and tart, with a wonderfully smooth and thick texture that makes every sip feel like a refreshing taste of summer. It’s a nostalgic treat that will transport you back to your happiest moments."
  },
  {
    name: "Freshly Baked Croissant",
    image: img3,
    description: "Experience the pure magic of a perfectly baked croissant. Each one is a work of art, with dozens of golden, flaky layers that give way to an irresistibly soft and airy interior. Its rich, buttery flavor makes it the perfect companion to a hot coffee or a cool scoop of ice cream, and it’s baked fresh every single morning."
  }
];

export default function HomePageMenu() {
  return (
    <section id="menu" className="py-10 bg-pink-100 ">
      <div className="container mx-auto px-6 text-center ">
        <h2 className="text-4xl font-bold text-pink-600 mb-4">Our Featured Treats</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Take a peek at some of our most popular items. Craving more? You can order from our full menu!
        </p>
        
        {/* Popular Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 
                        lg:grid-cols-3  m-6 relative bottom-20">
          {featuredItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col items-center mx-auto
                        max-w-sm md:max-w-xs hover:scale-105
                        transition-transform 
                        duration-300 mb-16 cursor-pointer" 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Image bubble */}
              <div className="h-36 w-36 rounded-full 
                              shadow-xl relative top-20 overflow-hidden
                              border-4 border-pink-300">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-fit object-cover"
                />
              </div>

              {/* Card content */}
              <div className="bg-pink-200 mt-6 p-5 
                                rounded-2xl shadow-md 
                                text-center w-full">
                <div className="mt-12">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <button className="mt-4 px-4 py-2 bg-pink-500
                                  text-white rounded-xl hover:bg-pink-600
                                    transition">
                    Order Now
                  </button>
                </div>
                
              </div>
            </motion.div>
          ))}
        </div>

        
        {/* Call-to-Action (CTA) Button */}
        <a href="/menu" className="inline-block px-8 py-4 
                                  relative bottom-10 bg-pink-600
                                text-white font-bold rounded-full 
                                shadow-lg transition-transform duration-300
                                hover:scale-105 hover:bg-pink-700">
          View Full Menu & Order
        </a>
      </div>
    </section>
  );
}