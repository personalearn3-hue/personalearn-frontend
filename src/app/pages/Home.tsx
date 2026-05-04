import { Search, Sparkles, Users, Heart, GraduationCap, Star } from "lucide-react";
import { motion } from "motion/react";
import { PersonaShowcase } from "../components/PersonaShowcase";
import { TrendingCourses } from "../components/TrendingCourses";
import { LearningFormats } from "../components/LearningFormats";
import { UserTypeSelection } from "../components/UserTypeSelection";
import { Testimonials } from "../components/Testimonials";
import { HowItWorks } from "../components/HowItWorks";
import { FAQSection } from "../components/FAQSection";

export function Home() {
  return (
    <>
      {/* Simplified Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-white pt-24 pb-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span className="text-sm text-orange-700">AI-Powered Trusted Human Learning</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              <span className="block">Personalize Your Teacher,</span>
              <span className="block bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                Not Just Your Content
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-4xl mx-auto leading-relaxed">
              We're not "Another AI Learn App."
            </p>
            <p className="text-2xl md:text-3xl mb-8 max-w-4xl mx-auto leading-relaxed">
              We're building an <span className="font-semibold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">AI-powered trusted human learning experience</span>.
            </p>

            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              PersonaLearn is the first platform where you choose <span className="font-semibold text-orange-600">who teaches you</span> - not just what you learn.
            </p>

            {/* Learn From Section */}
            <div className="mb-12">
              <p className="text-xl text-gray-700 mb-6">Learn from...</p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border-2 border-orange-200 shadow-md">
                  <Heart className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-800">Mom</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border-2 border-orange-200 shadow-md">
                  <Heart className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-800">Dad</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border-2 border-pink-200 shadow-md">
                  <Heart className="w-5 h-5 text-pink-600" />
                  <span className="text-gray-800">Grandma</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border-2 border-orange-200 shadow-md">
                  <GraduationCap className="w-5 h-5 text-orange-600" />
                  <span className="text-gray-800">Favorite Teacher</span>
                </div>
                <div className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border-2 border-pink-200 shadow-md">
                  <Star className="w-5 h-5 text-pink-600" />
                  <span className="text-gray-800">Cultural Figure</span>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-3xl mx-auto mb-8">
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
        </div>
      </section>

      {/* Other Sections */}
      <HowItWorks />
      <PersonaShowcase />
      <TrendingCourses />
      <LearningFormats />
      <UserTypeSelection />
      <Testimonials />
      <FAQSection />
    </>
  );
}
