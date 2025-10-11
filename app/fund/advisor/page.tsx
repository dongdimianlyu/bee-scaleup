'use client';

import { motion } from 'framer-motion';

export default function AdvisorPage() {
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
            Our Advisors
          </h1>
          <p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Meet our distinguished advisory board of industry veterans, successful entrepreneurs, and thought leaders who guide our mission and participants.
          </p>
        </motion.div>

        {/* Advisor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Serena Zhang */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                SZ
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Serena Zhang
              </h3>
              <p className="text-cyan-400 text-sm font-medium">Product Specialist & Marketing Advisor</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                Product Specialist at SKT Education Group in Shanghai, specializing in product management and user-centered strategy. Hosted some of the largest youth business competitions in China with 10,000+ participants.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full">Product Management</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">Marketing Strategy</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">User Experience</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>Education:</strong> Master&apos;s in Marketing (Johns Hopkins), BA in Economics & Communication (University of Washington)
              </p>
            </div>
          </motion.div>

          {/* Undisclosed Advisor 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                ?
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Undisclosed Advisor
              </h3>
              <p className="text-emerald-400 text-sm font-medium">Communication & Forum Management</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                Co-hosted one of the biggest college student forums in Malaysia, bringing together thousands of students for meaningful discussions and networking opportunities.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full">Communication</span>
                <span className="px-3 py-1 bg-teal-500/20 text-teal-300 text-xs rounded-full">Event Management</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs rounded-full">Student Engagement</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>Role:</strong> Advisor in effective communication at BEE &quot;SCALE-UP&quot; Competition
              </p>
            </div>
          </motion.div>

          {/* Yahaya Bin Basiron */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                YB
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Yahaya Bin Basiron
              </h3>
              <p className="text-orange-400 text-sm font-medium">STEM Leader & External Relations</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                PNB Global Scholar and Vice President of AMISO. Kennedy-Lugar Youth Exchange participant who served as Malaysia&apos;s youth ambassador to the United States, volunteering 200+ hours.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-300 text-xs rounded-full">STEM Leadership</span>
                <span className="px-3 py-1 bg-red-500/20 text-red-300 text-xs rounded-full">International Relations</span>
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 text-xs rounded-full">Team Management</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>Current:</strong> A-Levels at Kolej Yayasan UEM (PNB sponsored), Junior Engineer at Summit Features Sdn Bhd
              </p>
            </div>
          </motion.div>

          {/* Undisclosed Advisor 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass rounded-3xl p-6 border border-white/20 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
                ?
              </div>
              <h3 
                className="text-xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Undisclosed Advisor
              </h3>
              <p className="text-violet-400 text-sm font-medium">Academic Excellence & Economics</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-300 text-sm leading-relaxed">
                Achieved #6 globally in the International Economics Olympiad (IEO) and won numerous Economics Awards. Currently pursuing Bachelor&apos;s degree at University of Chicago.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-violet-500/20 text-violet-300 text-xs rounded-full">Economics</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">Academic Excellence</span>
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full">International Competition</span>
              </div>
              <p className="text-gray-400 text-xs">
                <strong>Current:</strong> Bachelor&apos;s student at University of Chicago
              </p>
            </div>
          </motion.div>
        </div>

        {/* Advisory Board Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass rounded-3xl p-8 border border-white/20 shadow-2xl text-center mt-12"
        >
          <div className="text-6xl mb-6">🌟</div>
          <h2 
            className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Expert Guidance & Mentorship
          </h2>
          <p 
            className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Our advisory board brings together industry veterans, academic leaders, and successful entrepreneurs from around the world. They provide strategic guidance, mentorship, and real-world insights to help participants excel in the BEE &quot;SCALE-UP&quot; Competition and beyond.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
