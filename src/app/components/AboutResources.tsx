import { BookOpen, HelpCircle, FileText, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const resources = [
  {
    icon: BookOpen,
    title: "Blog",
    description: "Read about education trends, AI innovation, and learning tips",
    link: "#blog",
  },
  {
    icon: HelpCircle,
    title: "Help Center",
    description: "Get answers to common questions and troubleshooting help",
    link: "#help",
  },
  {
    icon: FileText,
    title: "Resource Library",
    description: "Access guides, templates, and educational materials",
    link: "#resources",
  },
];

export function AboutResources() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-orange-600" />
            <span className="text-sm text-orange-700">Our Mission</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl mb-6">
            Democratizing <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Education</span>
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            At personaLearn, we believe everyone deserves access to world-class education from the best teachers, 
            regardless of location or schedule. By combining AI technology with licensed avatars from real educators
            and experts, we're making personalized learning accessible to millions worldwide.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.a
                key={resource.title}
                href={resource.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group block"
              >
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all transform hover:-translate-y-2">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-600 to-pink-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl mb-3">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>

                  <span className="text-pink-600 hover:text-pink-700 flex items-center gap-2 group">
                    <span>Explore</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}