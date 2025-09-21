import { motion } from "framer-motion";
import contactImg from "../assets/images/contactimg.jpeg"; // replace with your image
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
 <section id="contact" className="py-20 bg-pink-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 px-6 lg:px-12 items-center">
        
        {/* Left Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full h-full"
        >
          <img
            src={contactImg}
            alt="Contact"
            className="w-full h-full object-cover rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Right Side - Form + Info */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-6">
            Have questions, suggestions, or want to order a custom dessert?  
            Drop us a message and we’ll get back to you!
          </p>

          {/* Contact Form */}
          <form className="space-y-4 text-gray-400">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <button className="w-full bg-pink-500 text-white px-6 py-3 rounded-xl hover:bg-pink-600 ">
              Send Message
            </button>
          </form>

          {/* Extra Contact Info */}
          <div className="mt-8 space-y-4 text-gray-700">
            <p className="flex items-center gap-3"><span className="text-pink-500"><MapPin /> </span> 123 Sweet Street, Dessert City</p>
            <p className="flex items-center gap-3"><span className="text-pink-500"><Phone /> </span> +234 800 123 4567</p>
            <p className="flex items-center gap-3"><span className="text-pink-500"><Mail /> </span> hello@sweetsdelight.com</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
