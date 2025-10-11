'use client';

import { motion } from 'framer-motion';

export default function JudgesPage() {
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
            Our Judges
          </h1>
          <p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Meet the distinguished panel of industry experts who will evaluate and guide our participants through their entrepreneurial journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Judge 1: Mohd Fariz Bin Abu Bakar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-8 border border-white/20 shadow-2xl"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">MF</span>
              </div>
              <h3 
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Mohd Fariz Bin Abu Bakar
              </h3>
              <p className="text-blue-400 font-medium">Senior Corporate Advisor & Entrepreneur</p>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p className="text-sm leading-relaxed">
                With over 30 years of corporate, entrepreneurship, and operational experience across 20 industries in Malaysia and Indonesia, 
                Mohd Fariz brings exceptional expertise to our judging panel.
              </p>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-white font-semibold mb-2">Professional Background</h4>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Corporate finance at Bumiputra Merchant Bankers Berhad</li>
                    <li>• Former CEO of public listed company (Medas Corporation Berhad)</li>
                    <li>• Founder of natural personal care brand Elexia</li>
                    <li>• Dairy goat farming operations</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-2">Key Achievements</h4>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Arranged funding for Indonesian infrastructure projects worth over USD700 million</li>
                    <li>• Successfully managed complex reverse-take-over processes</li>
                    <li>• Strategic development and corporate restructuring expertise</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-2">Current Roles</h4>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Advisor to GolDeFi SA Ltd</li>
                    <li>• Partner at XP Group LLT</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-2">Education</h4>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• LL.B (Hons) from Aberystwyth University</li>
                    <li>• Harvard Business School (OPM35)</li>
                    <li>• Honorary Doctorate in Management from Lincoln University College, Malaysia</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Judge 2: Mr. Chuan */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-3xl p-8 border border-white/20 shadow-2xl"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">MC</span>
              </div>
              <h3 
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Mr. Chuan
              </h3>
              <p className="text-green-400 font-medium">Restaurant & Healthcare Entrepreneur</p>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p className="text-sm leading-relaxed">
                A successful entrepreneur with diverse business interests spanning the food service and healthcare industries.
              </p>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-white font-semibold mb-2">Business Ventures</h4>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Founder of DaLe Restaurant</li>
                    <li>• Owner of a physiotherapy center</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-2">Industry Experience</h4>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Food service and hospitality management</li>
                    <li>• Healthcare and rehabilitation services</li>
                    <li>• Small business operations and growth</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Judges Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass rounded-3xl p-6 border border-white/20 shadow-2xl text-center mt-8 max-w-4xl mx-auto"
        >
          <div className="text-4xl mb-4">
            <svg className="w-12 h-12 mx-auto text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <p 
            className="text-gray-300 text-sm"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Due to privacy and personal reasons, some judges are not listed publicly. 
            Our complete panel includes additional distinguished industry experts and successful entrepreneurs.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
