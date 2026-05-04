import { Search, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const learningScenes = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1758685848238-001e0cc182ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwZXhwbGFpbmluZyUyMHRvJTIwc3R1ZGVudHxlbnwxfHx8fDE3NzQ4NzM2Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Teacher explaining concepts on blackboard"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1611623516688-c47bb8d43311?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwd2F0Y2hpbmclMjBvbmxpbmUlMjB2aWRlbyUyMGxlc3NvbnxlbnwxfHx8fDE3NzQ4NzM2Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Student watching online video lesson"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1758270705518-b61b40527e76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBsZWFybmluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3NDg3MzY3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Students collaborating on learning project"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1752649935288-57c4e3b58ddc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx0ZWFjaGVyJTIwZXhwbGFpbmluZyUyMHRvJTIwc3R1ZGVudHxlbnwxfHx8fDE3NzQ4NzM2Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Creative learning in art studio"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBsZWFybmluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3NDg3MzY3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Group learning session"
  }
];

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % learningScenes.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + learningScenes.length) % learningScenes.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % learningScenes.length);
  };

  const getVisibleScenes = () => {
    const prev = (currentIndex - 1 + learningScenes.length) % learningScenes.length;
    const next = (currentIndex + 1) % learningScenes.length;
    return {
      left: learningScenes[prev],
      center: learningScenes[currentIndex],
      right: learningScenes[next]
    };
  };

  const scenes = getVisibleScenes();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-white pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center text-center gap-12">
          {/* Main Content - Centered */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-orange-700">AI-Powered Learning Platform</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              <span className="block">Learn Anything.</span>
              <span className="block bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                Taught by Anyone You Choose.
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience personalized education through AI-generated content from your favorite teachers, creators, and celebrities.
              Get video lessons, podcasts, slides, and more—customized to your learning style.
            </p>

            {/* Search Bar */}
            <div className="relative mb-8">
              <div className="flex items-center bg-white rounded-full shadow-lg border border-gray-200 overflow-hidden">
                <Search className="w-5 h-5 text-gray-400 ml-6" />
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className="flex-1 px-4 py-4 outline-none"
                />
                <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white hover:shadow-lg transition-all">
                  Search
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-xl transition-all transform hover:-translate-y-1">
                Start Learning
              </button>
              <button className="px-8 py-4 bg-white text-gray-700 rounded-full border-2 border-gray-300 hover:border-pink-600 hover:text-pink-600 transition-all transform hover:-translate-y-1">
                Explore Avatars
              </button>
            </div>
          </motion.div>

          {/* Dynamic Animated Learning Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-6xl"
          >
            <div className="relative flex items-center justify-center gap-6 px-12 py-16">
              {/* Navigation Buttons */}
              <button
                onClick={handlePrevious}
                className="absolute left-0 z-20 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all"
                aria-label="Previous scene"
              >
                <ChevronLeft className="w-6 h-6 text-orange-600" />
              </button>

              {/* Left Image */}
              <motion.div
                key={`left-${scenes.left.id}`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 0.4, x: 0, scale: 0.75 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative w-64 h-64 flex-shrink-0 hidden md:block"
              >
                <div className="relative backdrop-blur-md bg-white/30 rounded-2xl p-4 border border-white/40 shadow-lg">
                  <img
                    src={scenes.left.url}
                    alt={scenes.left.alt}
                    className="w-full h-56 object-cover rounded-xl blur-[1px]"
                  />
                </div>
              </motion.div>

              {/* Center Image (Main Focus) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`center-${scenes.center.id}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="relative w-full max-w-2xl flex-shrink-0"
                >
                  {/* Glow Effect Behind Center Image */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-orange-400 to-pink-500 rounded-3xl blur-2xl opacity-30"></div>

                  <div className="relative backdrop-blur-xl bg-white/50 rounded-3xl p-6 border border-white/60 shadow-2xl">
                    <img
                      src={scenes.center.url}
                      alt={scenes.center.alt}
                      className="w-full h-80 object-cover rounded-2xl"
                    />
                    {/* Caption */}
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-700 px-4">{scenes.center.alt}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Right Image */}
              <motion.div
                key={`right-${scenes.right.id}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 0.4, x: 0, scale: 0.75 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative w-64 h-64 flex-shrink-0 hidden md:block"
              >
                <div className="relative backdrop-blur-md bg-white/30 rounded-2xl p-4 border border-white/40 shadow-lg">
                  <img
                    src={scenes.right.url}
                    alt={scenes.right.alt}
                    className="w-full h-56 object-cover rounded-xl blur-[1px]"
                  />
                </div>
              </motion.div>

              <button
                onClick={handleNext}
                className="absolute right-0 z-20 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all"
                aria-label="Next scene"
              >
                <ChevronRight className="w-6 h-6 text-orange-600" />
              </button>
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {learningScenes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "w-8 bg-gradient-to-r from-orange-600 to-pink-600"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to scene ${index + 1}`}
                />
              ))}
            </div>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center text-gray-600 mt-6 italic"
            >
              "Anyone can learn anything, from anyone, in multiple ways."
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}