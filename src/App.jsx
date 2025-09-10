import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);

  const handleSealClick = () => {
    setSealBroken(true);
    setTimeout(() => setIsOpened(true), 1200);
  };

  // Generate floating hearts
  const floatingHearts = Array.from({ length: 15 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute text-pink-300 opacity-60 pointer-events-none"
      initial={{ 
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
        y: (typeof window !== 'undefined' ? window.innerHeight : 600) + 20,
        rotate: 0
      }}
      animate={{
        y: -100,
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
        rotate: 360
      }}
      transition={{
        duration: Math.random() * 3 + 4,
        repeat: Infinity,
        delay: Math.random() * 2,
        ease: "easeOut"
      }}
    >
      <Heart size={Math.random() * 20 + 10} fill="currentColor" />
    </motion.div>
  ));

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-orange-50 flex items-center justify-center p-4 overflow-hidden relative">
      
      {/* Background floating hearts */}
      <AnimatePresence>
        {isOpened && floatingHearts}
      </AnimatePresence>

      <div className="relative perspective-1000">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            /* Envelope */
            <motion.div
              key="envelope"
              className="relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Envelope Back */}
              <div className="w-80 h-56 bg-gradient-to-br from-amber-50 to-orange-100 rounded-lg shadow-2xl relative overflow-visible border border-orange-200">
                
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10 overflow-hidden rounded-lg">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-pink-300 rounded-full"></div>
                  <div className="absolute top-8 right-6 w-1 h-1 bg-pink-300 rounded-full"></div>
                  <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-pink-300 rounded-full"></div>
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-pink-300 rounded-full"></div>
                </div>

                {/* Envelope flap - This is the key fix */}
                <motion.div
                  className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-orange-200 to-amber-100 border-x border-t border-orange-200 origin-top z-20"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    transformOrigin: '50% 0%'
                  }}
                  animate={sealBroken ? { 
                    rotateX: -180,
                    z: -50
                  } : {}}
                  transition={{ 
                    duration: 1.2, 
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                />

                {/* Wax seal heart */}
                <AnimatePresence>
                  {!sealBroken && (
                    <motion.button
                      className="absolute top-8 left-1/2 transform -translate-x-1/2 z-30"
                      onClick={handleSealClick}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      exit={{ 
                        scale: 0, 
                        rotate: 180,
                        opacity: 0
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <motion.div
                        className="relative"
                        animate={{ 
                          boxShadow: [
                            '0 0 20px rgba(236, 72, 153, 0.5)',
                            '0 0 30px rgba(236, 72, 153, 0.8)',
                            '0 0 20px rgba(236, 72, 153, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-red-400 via-pink-500 to-red-600 rounded-full shadow-lg flex items-center justify-center border-4 border-red-300">
                          <Heart className="text-white" size={28} fill="currentColor" />
                        </div>
                      </motion.div>
                    </motion.button>
                  )}
                </AnimatePresence>


                {/* Envelope details */}
                <div className="absolute bottom-4 right-4 text-orange-400 text-xs font-semibold tracking-wide z-10">
                  For My Baby ♡
                </div>
              </div>
            </motion.div>
          ) : (
            /* Letter */
            <motion.div
              key="letter"
              className="w-96 max-w-full"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="font-main font-bold bg-gradient-to-br from-cream-50 to-amber-50 bg-white p-6 rounded-lg shadow-2xl border border-orange-100 relative overflow-hidden">
                
                {/* Paper texture overlay */}
                <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-orange-200 to-transparent"></div>
                
                {/* Letter content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="relative z-10"
                >
                  {/* Header with hearts */}
                  <div className="text-center mb-6">
                    <motion.div
                      className="flex justify-center items-center gap-2 mb-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      <h1 className="text-2xl font-bold text-rose-600 tracking-wide">
                        Happy Monthsary!
                      </h1>
                    </motion.div>
                  </div>

                  {/* Letter text */}
                  <motion.div
                    className="pace-y-4 text-gray-700 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                  >
                    <p className="font-medium  text-rose-700">To my Baby</p>
                    
                    <p className='py-1'>
                      Hello baby, I just want to say Happy Monthsary saaten and thank you for being my baby. Thank you for the lambing always and I appreciate everything that you do.
                    </p>
                    
                    <p  className='py-1'>
                      I hope we still go on and be strong as always kasi I know there's hope. I also wanna say I am feeling better about us mwehe. I also want to apologize sana sa ugali ko and all pero I do appreciate what you do kasi it helps me so much. Want ko rin mag sorry kasi wala akong money huhu but I promise babawi ako in the future, isspoil kita ng malala for the things na you like. For now, I hope you support me sa aking dream, and I'll spoil you my baby mwehe.
                    </p>
                    
                    <p  className='py-1'>
                      Thank you for making me feel valued, loved and appreciated every single day. I hope emvrydmay imto mwehe kasi it helps me a lot like really. I just wanna say na continue lang what you are doing and fight for your dreams and I'll be here to always support you. I love you Angel my baby, Happy monthsary saaten mwehe.
                    </p>
                    
                    <p className="text-center font-medium text-rose-600 mt-6">
                      I love you the most ♡
                    </p>
                    
                    <p className="text-right text-rose-600 font-medium mt-8">
                      Forever yours,<br/>
                      Chard 💕
                    </p>
                  </motion.div>
                </motion.div>

                {/* Decorative corner elements */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-pink-200 opacity-30"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-pink-200 opacity-30"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-200 opacity-30"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-pink-200 opacity-30"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Instructions */}
      <AnimatePresence>
        {!isOpened && !sealBroken && (
          <motion.div
            className="absolute bottom-8 text-center text-rose-500 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 1 }}
          >
            Click the heart to open your letter ♡
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;