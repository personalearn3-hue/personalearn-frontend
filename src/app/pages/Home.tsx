import { Search, Heart, GraduationCap, Star } from "lucide-react";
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
      {/* Hero */}
      <section className="bg-white pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Choose who<br />teaches you.
            </h1>

            <p className="text-xl text-gray-500 mb-10 max-w-xl mx-auto">
              Learn anything from the people who inspire you most.
            </p>

            {/* Search Bar */}
            <div className="flex items-center bg-white rounded-full shadow-md border border-gray-200 overflow-hidden max-w-2xl mx-auto mb-10">
              <Search className="w-5 h-5 text-gray-400 ml-6 shrink-0" />
              <input
                type="text"
                placeholder="What do you want to learn?"
                className="flex-1 px-4 py-4 outline-none text-gray-800 placeholder:text-gray-400"
              />
              <button className="px-7 py-4 bg-orange-500 hover:bg-orange-600 text-white font-medium transition-colors shrink-0">
                Search
              </button>
            </div>

            {/* Learn From Pills */}
            <p className="text-sm text-gray-400 uppercase tracking-wide mb-4">Learn from</p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 shadow-sm text-gray-700 text-sm">
                <Heart className="w-4 h-4 text-orange-400" />
                Mom
              </div>
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 shadow-sm text-gray-700 text-sm">
                <Heart className="w-4 h-4 text-orange-400" />
                Dad
              </div>
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 shadow-sm text-gray-700 text-sm">
                <Heart className="w-4 h-4 text-orange-400" />
                Grandma
              </div>
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 shadow-sm text-gray-700 text-sm">
                <GraduationCap className="w-4 h-4 text-orange-400" />
                Favorite Teacher
              </div>
              <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 shadow-sm text-gray-700 text-sm">
                <Star className="w-4 h-4 text-orange-400" />
                Cultural Figure
              </div>
            </div>
          </motion.div>
        </div>

        {/* Social Proof */}
        <div className="mt-16 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 py-8 flex flex-wrap justify-center gap-10 text-center">
            <div>
              <p className="text-2xl font-bold text-gray-900">10k+</p>
              <p className="text-sm text-gray-400 mt-0.5">Learners</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">500+</p>
              <p className="text-sm text-gray-400 mt-0.5">Avatars</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">95%</p>
              <p className="text-sm text-gray-400 mt-0.5">Satisfaction</p>
            </div>
          </div>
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
