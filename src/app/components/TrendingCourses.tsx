import { Brain, TrendingUp, Code, Mic, Palette, BarChart } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

const categories = ["All", "Technology", "Business", "Creative", "Science", "Lifestyle"];

const courses = [
  {
    icon: Brain,
    title: "Introduction to AI",
    students: "45,230",
    category: "Technology",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: TrendingUp,
    title: "Financial Freedom",
    students: "32,100",
    category: "Business",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Code,
    title: "Full-Stack Development",
    students: "28,450",
    category: "Technology",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Mic,
    title: "Public Speaking Mastery",
    students: "19,800",
    category: "Lifestyle",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Palette,
    title: "UI/UX Design Fundamentals",
    students: "24,600",
    category: "Creative",
    color: "from-pink-500 to-purple-500",
  },
  {
    icon: BarChart,
    title: "Data Science & Analytics",
    students: "31,200",
    category: "Technology",
    color: "from-indigo-500 to-blue-500",
  },
];

export function TrendingCourses() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = activeCategory === "All" 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  return (
    <section id="curriculum" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">
            Trending <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Curriculum</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore the most popular subjects being learned right now
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                activeCategory === category
                  ? "bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-pink-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer border border-gray-100">
                  {/* Icon with Gradient */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl mb-3">{course.title}</h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">{course.students} students</span>
                    <span className="text-xs px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
                      {course.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all">
            Browse All Curriculum
          </button>
        </div>
      </div>
    </section>
  );
}