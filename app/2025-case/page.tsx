'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Case2025Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 
            className="text-5xl md:text-7xl font-bold text-gradient-holographic mb-6 glow-text-cyan"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            2025 Case
          </h1>
          <p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Explore the 2025 business case challenge that will test participants&apos; analytical skills, strategic thinking, and innovative solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-6 md:p-10 border border-white/20 shadow-2xl"
        >
          <div className="mb-8">
            <h2
              className="text-3xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              DaLe Restaurant: A culinary asset
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            <div className="relative w-full overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-xl">
              <Image
                src="/logos/dale.png"
                alt="DaLe Restaurant front facade"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <div className="space-y-6 text-gray-200" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              <section className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-semibold text-white">Our Story</h3>
                <p className="leading-relaxed">
                  Welcome to Dale Restaurant, where authentic Chinese culinary traditions meet the vibrant spirit of Penang. Nestled in the picturesque neighborhood of Tanjung Bungah, our restaurant has become a beloved gathering place for families, friends, and food enthusiasts seeking genuine flavors and warm hospitality. Our journey began with a simple vision: to create a space where the rich heritage of Chinese cuisine could be celebrated and shared with our community. What started as Juniper Tree Cafe has evolved into Dale Restaurant (大樂餐廳), reflecting our commitment to bringing joy and great taste to every table.
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-semibold text-white">Our Philosophy</h3>
                <p className="leading-relaxed">
                  At Dale Restaurant, we believe that great food brings people together. Every dish we serve tells a story—of time-honored recipes passed down through generations, of fresh ingredients carefully selected each day, and of the passion our culinary team pours into their craft. We&apos;re dedicated to:
                </p>
                <ul className="space-y-3">
                  <li className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <p className="font-medium text-white">Commitment to quality</p>
                    <p className="text-sm text-gray-300">Using only the freshest ingredients to ensure every meal exceeds expectations</p>
                  </li>
                  <li className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
                    <p className="font-medium text-white">Community</p>
                    <p className="text-sm text-gray-300">Creating a welcoming atmosphere where memories are made and traditions are celebrated. Our location offers a serene escape from the bustling city, providing the perfect setting for intimate dinners, family celebrations, and special occasions.</p>
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-semibold text-white">Our Promise</h3>
                <p className="leading-relaxed">
                  When you dine with us, you&apos;re not just a customer—you&apos;re part of the Dale Restaurant family. We&apos;re committed to making every visit memorable, whether you&apos;re joining us for a casual lunch, a special celebration, or simply craving the comforting flavors of home-cooked Chinese cuisine.
                </p>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
