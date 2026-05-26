import React from "react";
import { motion } from "framer-motion";

const DPIITPage = () => {
  return (
    <div className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 min-h-screen">
      {/* Hero Section */}
      <header className="text-center py-20">
        <motion.h1
          className="text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          DPIIT Recognition Made Simple
        </motion.h1>
        <motion.p
          className="text-lg text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Unlock exclusive startup benefits with ease!
        </motion.p>
        <motion.button
          className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Get DPIIT Recognition Now
        </motion.button>
      </header>

      {/* Benefits Section */}
      <section className="py-16 px-8">
        <motion.h2
          className="text-3xl font-semibold text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Why Choose Startup Connect?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Simplified Application Process",
              description: "We guide you step-by-step to make it easy.",
              icon: "📝",
            },
            {
              title: "Expert Guidance",
              description: "Connect with experts to meet the criteria.",
              icon: "💡",
            },
            {
              title: "Track Progress",
              description: "Monitor your application with real-time updates.",
              icon: "📊",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl text-blue-500 mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-blue-50">
        <motion.h2
          className="text-3xl font-semibold text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          How It Works
        </motion.h2>
        <ol className="max-w-4xl mx-auto space-y-6 text-gray-700">
          {[
            "Sign Up: Register on Startup Connect.",
            "Eligibility Check: Ensure your startup qualifies.",
            "Submit Documents: Upload securely and apply.",
            "Track Progress: Get real-time updates.",
          ].map((step, index) => (
            <motion.li
              key={index}
              className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow hover:shadow-lg transition duration-300"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
                {index + 1}
              </span>
              <p>{step}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center bg-gray-800 text-white">
        <p>© 2024 Startup Connect. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default DPIITPage;
