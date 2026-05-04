import { motion } from "motion/react";
import { Users, Video, Sparkles, Shield, Award, TrendingUp } from "lucide-react";
import { LicensingSection } from "../components/LicensingSection";

export function Creators() {
  return (
    <div className="pt-16">
      {/* Hero Section for Creators */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-white py-20">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              <span className="block">For Creators</span>
              <span className="block bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                & Educators
              </span>
            </h1>

            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              License your avatar. Reach millions of learners. Amplify your teaching impact while your AI avatar educates 24/7.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-xl transition-all transform hover:-translate-y-1">
                Become a Creator
              </button>
              <button className="px-8 py-4 bg-white text-gray-700 rounded-full border-2 border-gray-300 hover:border-pink-600 hover:text-pink-600 transition-all transform hover:-translate-y-1">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">
              Why Join <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">PersonaLearn</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your teaching expertise into a scalable AI-powered learning experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-100"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Video className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Create Once, Teach Forever</h3>
              <p className="text-gray-600">
                Your AI avatar teaches continuously across videos, podcasts, slides, and documents - reaching learners 24/7.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-100"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Amplify Your Impact</h3>
              <p className="text-gray-600">
                Share your unique teaching style with countless learners. Make a difference in lives you never thought possible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-100"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Reach Global Audience</h3>
              <p className="text-gray-600">
                Expand beyond physical classrooms. Your expertise reaches millions of learners worldwide.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-100"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Full Control & Protection</h3>
              <p className="text-gray-600">
                You maintain complete ownership. Set your terms, control usage, and protect your intellectual property.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-100"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Build Your Legacy</h3>
              <p className="text-gray-600">
                Create a lasting impact. Your teaching style and knowledge continue to inspire future generations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl border border-orange-100"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Join Elite Community</h3>
              <p className="text-gray-600">
                Connect with top educators and creators. Collaborate, share insights, and grow together.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Licensing Section */}
      <LicensingSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl text-white mb-6">
              Ready to Transform Education?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join the future of personalized learning. License your avatar and amplify your teaching impact.
            </p>
            <button className="px-10 py-5 bg-white text-orange-600 rounded-full hover:shadow-2xl transition-all transform hover:-translate-y-1 text-lg">
              Apply Now
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
