import { UserCircle, BookOpen, Sparkles, Play } from "lucide-react";
import { Link } from "react-router";

import { motion } from "motion/react";

const steps = [
  {
    icon: UserCircle,
    number: "01",
    title: "Choose an Avatar",
    description: "Browse our library of licensed educators, experts, and creators. Pick the voice and style you want to learn from.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Select a Topic",
    description: "Tell us what you want to learn. From advanced physics to creative writing, we've got you covered.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "AI Generates Content",
    description: "Our AI creates personalized videos, podcasts, slides, and documents tailored to your learning style.",
    color: "from-pink-500 to-orange-500",
  },
  {
    icon: Play,
    number: "04",
    title: "Start Learning",
    description: "Dive into your customized course. Learn at your own pace, on any device, anytime.",
    color: "from-green-500 to-emerald-500",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            How It <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get started with personaLearn in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connecting Line (hidden on mobile, shown on desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-purple-300 to-blue-300 z-0"></div>
                )}

                <div className="relative z-10 text-center">
                  {/* Number Badge */}
                  <div className="inline-block mb-4">
                    <div className={`relative w-32 h-32 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-12 h-12 text-white" />
                      <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center">
                        <span className="text-lg font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <Link 
            to="/signup" 
            className="inline-block px-8 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-xl transition-all transform hover:-translate-y-1">
            Get Started Now
          </Link>
        </div>
      </div>
    </section>
  );
}