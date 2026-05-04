import { GraduationCap, Users, Heart, Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const userTypes = [
  {
    icon: GraduationCap,
    title: "Student",
    description: "Learn anything from anyone, personalized to your pace and style",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Teacher",
    description: "Enhance your teaching with AI-powered personalized content for each student",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Heart,
    title: "Parent",
    description: "Support your child's learning with engaging AI tutors and progress tracking",
    color: "from-pink-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Admin",
    description: "Manage institutional learning with AI-powered analytics and insights",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Sparkles,
    title: "Creator",
    description: "Monetize your expertise by licensing your avatar to millions of learners",
    color: "from-orange-500 to-yellow-500",
  },
];

export function UserTypeSelection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Who <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Are You?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            personaLearn is designed for everyone in the learning ecosystem
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {userTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-full cursor-pointer">
                  {/* Card */}
                  <div className="h-full bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-transparent transition-all shadow-lg hover:shadow-2xl transform hover:-translate-y-2">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl mb-3">{type.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{type.description}</p>

                    <button className="text-pink-600 hover:text-pink-700 flex items-center gap-2 group">
                      <span>Learn more</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>

                  {/* Gradient Border on Hover */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${type.color} opacity-0 group-hover:opacity-100 transition-opacity -z-10`}></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}