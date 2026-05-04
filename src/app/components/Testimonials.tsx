import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Alex Chen",
    role: "Computer Science Student",
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHN0dWRlbnQlMjBsZWFybmluZ3xlbnwxfHx8fDE3NzQ4MzE2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    quote: "Learning Python from an AI version of my favorite YouTuber made it so much more engaging. I finally understand concepts that confused me for months!",
  },
  {
    name: "Sarah Mitchell",
    role: "Entrepreneur",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBpbnN0cnVjdG9yJTIwY29hY2h8ZW58MXx8fHwxNzc0ODMxNjkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    quote: "The flexibility to learn business strategy through podcasts during my commute has been game-changing. It's like having a personal mentor.",
  },
  {
    name: "David Park",
    role: "High School Teacher",
    image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDgwMjU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
    quote: "My students are more engaged than ever. They love choosing their preferred teaching avatar and learning at their own pace.",
  },
];

const stats = [
  { value: "92%", label: "Improved learning retention" },
  { value: "4.8/5", label: "Average student rating" },
  { value: "2M+", label: "Active learners worldwide" },
  { value: "500+", label: "Expert avatars available" },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">
            What Our <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Learners Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join millions of students transforming their learning experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all h-full border border-gray-100">
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-pink-600 mb-4 opacity-50" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}