import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import { motion } from "motion/react";

const personas = [
  {
    name: "Dr. Sarah Chen",
    subject: "Quantum Physics",
    image: "https://images.unsplash.com/photo-1758685845906-6f705cde4fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhY2hlciUyMHByb2Zlc3NvciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDgzMTY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Marcus Johnson",
    subject: "Business & Finance",
    image: "https://images.unsplash.com/photo-1702351002798-6ccc7598494a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWxlYnJpdHklMjBzcGVha2VyJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3NDgzMTY5MXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Emma Williams",
    subject: "Public Speaking",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBpbnN0cnVjdG9yJTIwY29hY2h8ZW58MXx8fHwxNzc0ODMxNjkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Prof. David Lee",
    subject: "Machine Learning",
    image: "https://images.unsplash.com/photo-1758270704925-fa59d93119c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwdGVhY2hlciUyMGVkdWNhdG9yfGVufDF8fHx8MTc3NDgzMTY5MXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "Sophia Martinez",
    subject: "Creative Writing",
    image: "https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0ODA1NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    name: "James Anderson",
    subject: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDgwMjU0OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function PersonaShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="avatars" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">
            Learn from <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">AI Avatars</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from hundreds of licensed avatars—teachers, experts, and creators—to guide your learning journey
          </p>
        </div>

        {/* Persona Scroll Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide px-12 py-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {personas.map((persona, index) => (
              <motion.div
                key={persona.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex-shrink-0 w-72"
              >
                <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer border border-gray-100">
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={persona.image}
                      alt={persona.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* AI-Powered Tag */}
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-1 bg-pink-600 text-white px-3 py-1 rounded-full text-xs">
                        <Sparkles className="w-3 h-3" />
                        <span>AI-powered</span>
                      </div>
                    </div>

                    {/* Name & Subject */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl text-white mb-1">{persona.name}</h3>
                      <p className="text-orange-200 text-sm">{persona.subject}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all">
            View All Avatars
          </button>
        </div>
      </div>
    </section>
  );
}