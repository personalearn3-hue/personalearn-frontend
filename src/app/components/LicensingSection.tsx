import { Sparkles, DollarSign, Users, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const benefits = [
  {
    icon: DollarSign,
    title: "Earn Passive Income",
    description: "License your voice and image to earn royalties every time someone uses your avatar",
  },
  {
    icon: Users,
    title: "Reach More Students",
    description: "Your teaching can reach thousands without scheduling conflicts or physical limitations",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Brand",
    description: "Expand your influence and establish yourself as an authority in your field",
  },
];

export function LicensingSection() {
  return (
    <section id="creators" className="py-20 bg-gradient-to-br from-orange-50 via-pink-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-orange-700">For Creators & Educators</span>
            </div>

            <h2 className="text-4xl md:text-5xl mb-6">
              Monetize <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Your Avatar</span>
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              License your voice, image, and teaching style to personaLearn. 
              Let AI create unlimited educational content in your style while you earn royalties.
            </p>

            <div className="space-y-6 mb-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-xl transition-all transform hover:-translate-y-1">
              Become an Avatar Creator
            </button>
          </motion.div>

          {/* Right Content - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            <div className="backdrop-blur-xl bg-white/80 rounded-2xl p-8 border border-white/50 shadow-xl">
              <div className="text-5xl mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                $12K+
              </div>
              <p className="text-gray-600">Average monthly earnings per creator</p>
            </div>

            <div className="backdrop-blur-xl bg-white/80 rounded-2xl p-8 border border-white/50 shadow-xl">
              <div className="text-5xl mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                500+
              </div>
              <p className="text-gray-600">Licensed avatars available</p>
            </div>

            <div className="backdrop-blur-xl bg-white/80 rounded-2xl p-8 border border-white/50 shadow-xl">
              <div className="text-5xl mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                2M+
              </div>
              <p className="text-gray-600">Students learning with AI avatars</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}