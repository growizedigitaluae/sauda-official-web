"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, Loader2 } from "lucide-react";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      // CORRECTION: Added a leading slash and ensured path matches src/app/api/contact/route.ts
      const res = await fetch("/api/contact/", { 
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.toLowerCase().trim() }), // Clean the email data
      });

      // Log the response for debugging in the browser console
      console.log("Response Status:", res.status);

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        // If the server returns 400 or 500, we catch it here
        const errorData = await res.json();
        console.error("API Error Response:", errorData);
        setStatus("error");
      }
    } catch (error) {
      console.error("Network/Fetch error:", error);
      setStatus("error");
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-white font-sans">
      
      {/* Background Video Section */}
      <div className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline className="h-full w-full object-cover">
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-tr from-white/95 via-white/50 to-gray-100/70 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          {/* Logo */}
          <div className="mb-12 md:mb-16 flex justify-center">
             <Image 
                src="/logo.png" 
                alt="Luxury Abaya Logo" 
                width={320}
                height={120}
                priority
                className="object-contain drop-shadow-sm"
             />
          </div>

          <h1 className="text-4xl md:text-6xl font-extralight text-gray-900 tracking-[0.2em] uppercase mb-6">
            Coming Soon
          </h1>
          
          <p className="text-gray-600 text-sm md:text-base mb-12 font-light tracking-[0.3em] uppercase max-w-xl mx-auto leading-loose">
            Redefining Elegance <br /> 
            <span className="text-xs italic lowercase">Exclusively for US & Europe</span>
          </p>

          {/* Form */}
          <div className="bg-white/30 backdrop-blur-xl p-8 rounded-sm border border-white/50 shadow-2xl max-w-md mx-auto">
             <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL" 
                  className="w-full px-4 py-4 rounded-none bg-white/80 border-b border-gray-300 focus:outline-none focus:border-gray-900 transition text-[10px] tracking-widest uppercase text-center placeholder:text-gray-400"
                />
                <button 
                  disabled={status === "loading"}
                  className="w-full bg-gray-900 text-white py-4 rounded-none hover:bg-black transition duration-500 font-light uppercase tracking-[0.3em] text-xs flex justify-center items-center"
                >
                  {status === "loading" ? (
                    <Loader2 className="animate-spin" size={16} />
                  ) : status === "success" ? (
                    "Thank You"
                  ) : (
                    "Notify Me"
                  )}
                </button>
                {status === "success" && (
                  <p className="text-green-700 text-[10px] tracking-widest uppercase mt-3 font-medium">
                    We will be in touch shortly.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-600 text-[10px] tracking-widest uppercase mt-3 font-medium">
                    Submission failed. Please try again.
                  </p>
                )}
             </form>
             
             {/* Contact Details */}
             <div className="mt-10 pt-8 border-t border-gray-200/50 flex flex-col md:flex-row justify-center gap-6 text-gray-500">
                <a href="tel:+97168055447" className="flex items-center justify-center gap-2 hover:text-black transition duration-300">
                  <Phone size={14} strokeWidth={1} /> 
                  <span className="text-[10px] tracking-widest uppercase font-medium">+971 680 55447</span>
                </a>
                <a href="mailto:info@saudafashion.com" className="flex items-center justify-center gap-2 hover:text-black transition duration-300">
                  <Mail size={14} strokeWidth={1} /> 
                  <span className="text-[10px] tracking-widest lowercase font-medium">info@saudafashion.com</span>
                </a>
             </div>
          </div>
        </motion.div>
      </div>

      {/* WhatsApp Button */}
      <div className="fixed bottom-10 right-10 z-50 flex items-center gap-4">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-gray-100 shadow-sm hidden md:block"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase text-gray-900 font-medium">
            Chat with us
          </span>
        </motion.div>

        <motion.a
          href="https://wa.me/971544802041" // Updated with your phone number from the footer
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.15, rotate: 3 }}
          className="flex items-center justify-center cursor-pointer shadow-2xl rounded-full"
        >
          <Image 
            src="/whatsapp-logo.png" 
            alt="Chat on WhatsApp"
            width={70} 
            height={70}
            className="object-contain drop-shadow-lg"
          />
        </motion.a>
      </div>
    </main>
  );
}