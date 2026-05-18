import { motion } from "motion/react";
import { Target, Users, Lightbulb, Heart, Globe, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { AboutResources } from "../components/AboutResources";

export function About() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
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
              <span className="block">About</span>
              <span className="block bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                PersonaLearn
              </span>
            </h1>

            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing education by putting the power of choice in learners' hands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">Our Mission</h2>
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-4">
              We're not building "Another AI Learn App."
            </p>
            <p className="text-3xl max-w-4xl mx-auto leading-relaxed">
              We're creating an <span className="font-semibold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">AI-powered trusted human learning experience</span>.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl mb-6">What Makes Us Different?</h3>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                PersonaLearn is the <span className="font-semibold text-orange-600">first platform where you choose who teaches you</span> - not just what you learn.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe learning is deeply personal. The way someone explains a concept, their teaching style, and their unique perspective can make all the difference. That's why we've built a platform that lets you learn from the voices you trust most.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-gradient-to-br from-orange-50 to-pink-50 rounded-3xl border border-orange-100"
            >
              <h4 className="text-2xl mb-4 font-semibold">Learn From Anyone</h4>
              <ul className="space-y-3 text-lg text-gray-700">
                <li className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  <span>Your mom or dad's comforting voice</span>
                </li>
                <li className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  <span>Your grandma's patient explanations</span>
                </li>
                <li className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  <span>Your favorite teacher's unique style</span>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-pink-600 flex-shrink-0" />
                  <span>Cultural figures you admire</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-orange-300 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Trust & Safety</h3>
              <p className="text-gray-600">
                We prioritize licensed, authentic personas with proper consent and ethical AI usage. Your learning experience is built on trust.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-orange-300 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Personalization</h3>
              <p className="text-gray-600">
                Every learner is unique. We believe in tailoring not just content, but the entire teaching experience to match your preferences.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-orange-300 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl mb-3">Community</h3>
              <p className="text-gray-600">
                We're building a community of learners, educators, and creators who believe in the power of human connection in education.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 md:order-1"
            >
              <div className="p-8 bg-gradient-to-br from-orange-600 to-pink-600 rounded-3xl text-white">
                <Target className="w-12 h-12 mb-6" />
                <h3 className="text-3xl mb-4">Our Vision</h3>
                <p className="text-lg leading-relaxed mb-4">
                  We envision a world where education is truly accessible and personal - where anyone can learn anything from the voices they trust and admire.
                </p>
                <p className="text-lg leading-relaxed">
                  By combining cutting-edge AI technology with the irreplaceable value of human teaching styles, we're creating learning experiences that inspire, engage, and transform.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 md:order-2"
            >
              <h3 className="text-3xl mb-6">The Future of Learning</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-xl mb-2">AI-Powered, Human-Centered</h4>
                    <p className="text-gray-600">
                      Technology that amplifies human connection, not replaces it.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Globe className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="text-xl mb-2">Global Access</h4>
                    <p className="text-gray-600">
                      Breaking down barriers to quality education worldwide.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Heart className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-xl mb-2">Lifelong Learning</h4>
                    <p className="text-gray-600">
                      Supporting learners at every stage of their journey.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Resources Section */}
      <AboutResources />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              Join the <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Learning Revolution</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience education that's personalized to you - not just what you learn, but who teaches you.
            </p>
            <Link 
              to="/signup"
              className="inline-block px-10 py-5 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-2xl transition-all transform hover:-translate-y-1 text-lg">
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
