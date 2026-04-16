"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("https://formspree.io/f/mldbakoq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully! ✅");
        setFormData({ name: "", email: "", message: "" });
      } else {
        const data = await response.json();
        setStatus(data.error || "Failed to send message. ❌");
      }
    } catch {
      setStatus("An error occurred. Try again later. ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-[#959A4A]"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Get in Touch
        </motion.h2>

        <motion.p
          className="mt-4 text-gray-400"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Feel free to reach out for collaborations or just to say hi!
        </motion.p>

        {/* Social Icons */}
        <motion.div
          className="flex justify-center gap-6 mt-6 text-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <a href="https://web.facebook.com/Nationsound.only1" target="_blank">
            <FaFacebook className="hover:text-blue-500 transition" />
          </a>
          <a href="https://instagram.com" target="_blank">
            <FaInstagram className="hover:text-pink-500 transition" />
          </a>
          <a href="https://x.com/NationSound4" target="_blank">
            <FaTwitter className="hover:text-sky-400 transition" />
          </a>
          <a href="https://www.linkedin.com/in/olusola-oguntuase-779069353/" target="_blank">
            <FaLinkedin className="hover:text-blue-400 transition" />
          </a>
          <a href="https://github.com/Nationsound" target="_blank">
            <FaGithub className="hover:text-gray-300 transition" />
          </a>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="mt-10 space-y-4 bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-md"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-[#959A4A]"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-[#959A4A]"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-[#959A4A]"
          />

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 bg-[#959A4A] text-black font-semibold rounded-lg hover:bg-violet-600 hover:text-white transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>
        </motion.form>

        {/* Status */}
        {status && (
          <p className="mt-4 text-sm text-gray-300">
            {status}
          </p>
        )}
      </div>
    </section>
  );
};

export default Contact;