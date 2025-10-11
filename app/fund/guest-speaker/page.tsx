'use client';

import { motion } from 'framer-motion';

export default function GuestSpeakerPage() {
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
            Guest Speakers
          </h1>
          <p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Join us for inspiring talks from industry leaders, successful entrepreneurs, and thought leaders who will share their insights and experiences.
          </p>
        </motion.div>

        {/* Guest Speaker Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Chua Zhi Yu */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                CZY
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Chua Zhi Yu
              </h3>
              <p className="text-blue-400 text-sm font-medium">Investment Banking & Private Equity</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                Extensive experience in investment banking and private equity with strong commitment to pro-bono consulting and leadership development. Passionate about driving meaningful change and creating lasting impact in communities.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">Investment Banking</span>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full">Private Equity</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">Leadership Development</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>Current:</strong> Student at University College London
              </p>
              <p className="text-gray-400 text-xs italic">
                &quot;To grow, look ahead; to truly succeed, look back and give back.&quot;
              </p>
            </div>
          </motion.div>

          {/* Simon Liao */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                SL
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Simon Liao
              </h3>
              <p className="text-emerald-400 text-sm font-medium">Data Engineer & AI Specialist</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                Data Engineer at Quantopia specializing in building quantitative trading systems using Python and LLM technologies. Leader of Capisa, an AI Admission Counseling team collaborating with experts from Tsinghua and Peking University.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full">Data Engineering</span>
                <span className="px-3 py-1 bg-teal-500/20 text-teal-300 text-xs rounded-full">AI & LLM</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs rounded-full">Quantitative Trading</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>School:</strong> Avenues Shenzhen | <strong>Company:</strong> Capisa
              </p>
              <div className="text-gray-400 text-xs space-y-1">
                <p><strong>Contact:</strong> Simon09731@outlook.com</p>
                <p><strong>WeChat:</strong> Simon_JULY31L</p>
                <p><strong>Phone:</strong> +86 13691779448</p>
              </div>
            </div>
          </motion.div>

          {/* Dr. Lim Mah Hui */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                LMH
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Dr. Lim Mah Hui
              </h3>
              <p className="text-amber-400 text-sm font-medium">Former City Councillor & Senior Banker</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                Former Penang Island city councillor, professor, and senior banker with career spanning Chemical Bank (JP Morgan Chase), Credit Suisse First Boston, Deutsche Bank, Standard Chartered Bank, and Asian Development Bank.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full">Banking</span>
                <span className="px-3 py-1 bg-orange-500/20 text-orange-300 text-xs rounded-full">Public Service</span>
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 text-xs rounded-full">Academic</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>Education:</strong> B.A. Economics (University of Malaya), Masters in International Affairs & Sociology, Ph.D. Development Studies (University of Pittsburgh)
              </p>
              <p className="text-gray-400 text-xs">
                <strong>Current:</strong> Chairman of Third World Network (TWN)
              </p>
            </div>
          </motion.div>
        </div>

        {/* Additional Guest Speakers Notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass rounded-3xl p-8 border border-white/20 shadow-2xl text-center mt-12"
        >
          <div className="text-6xl mb-6">🔒</div>
          <h2 
            className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Additional Guest Speakers
          </h2>
          <p 
            className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Due to privacy & personal reasons, some guest speakers are only posted internally through our participant dashboard exclusively. Registered participants will have access to the complete speaker lineup and exclusive content.
          </p>
        </motion.div>

        {/* Guest Speaker Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass rounded-3xl p-8 border border-white/20 shadow-2xl text-center mt-8"
        >
          <div className="text-6xl mb-6">🎤</div>
          <h2 
            className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Inspiring Talks & Insights
          </h2>
          <p 
            className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Our guest speakers bring decades of experience from diverse industries including investment banking, artificial intelligence, data engineering, and public service. They will share valuable insights into entrepreneurship, innovation, and industry trends that will inspire and guide participants in their journey.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
