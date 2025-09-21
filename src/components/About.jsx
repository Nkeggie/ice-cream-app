import { motion } from "framer-motion";
import aboutUsImage from "../assets/images/parlor.png";

export default function AboutUsSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-pink-600 mb-4"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Story
        </motion.h2>

        <motion.p
          className="text-lg text-pink-300 italic mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Crafting joy, one scoop, shake, and pastry at a time.
        </motion.p>

        {/* Story Block : Image Left, Text Right */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">
          {/* Image Column */}
          <motion.div
            className="md:w-1/2 lg:w-[50%]"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={aboutUsImage}
              alt="Our Story - Ice cream making"
              className="rounded-3xl shadow-xl object-cover w-full h-auto"
            />
          </motion.div>

          {/* Text Column */}
          <motion.div
            className="md:w-1/2 lg:w-[40%] text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              From a Family Dream to Your Favorite Treat Spot
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              It all began in a tiny kitchen, fueled by a passion for creating unforgettable sweet moments.
              Our founders, a team of dessert enthusiasts, embarked on a journey to perfect classic recipes
              and invent new, exciting flavors. We believe that every scoop of ice cream, every swirl of a
              milkshake, and every flaky pastry tells a story of dedication and joy.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our commitment is simple: use only the freshest, highest-quality ingredients, pour love into every
              creation, and build a welcoming space where friends and family can gather. We're more than just
              a dessert shop; we're a place for smiles, celebrations, and delightful everyday indulgences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
