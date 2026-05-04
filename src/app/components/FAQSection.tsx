import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    question: "What is personaLearn?",
    answer: "personaLearn is an AI-powered education platform that lets you learn any subject through the avatar of your favorite teacher, creator, or celebrity. We use licensed avatars to generate personalized video lessons, podcasts, slides, and documents tailored to your learning style.",
  },
  {
    question: "How does the AI avatar technology work?",
    answer: "We work with educators and creators to license their voice, image, and teaching style. Our AI then uses this data to generate authentic educational content that maintains the avatar's unique teaching approach while adapting to individual learning needs.",
  },
  {
    question: "Are the avatars real people?",
    answer: "Yes! All avatars on personaLearn are licensed from real educators, experts, and creators who have given permission for their voice and likeness to be used. They receive royalties for every curriculum taken with their avatar.",
  },
  {
    question: "What subjects can I learn?",
    answer: "personaLearn covers a wide range of subjects including technology, business, science, arts, languages, and more. Our library is constantly growing with new courses and topics added regularly.",
  },
  {
    question: "Can I use personaLearn on mobile?",
    answer: "Absolutely! personaLearn is available on web, iOS, and Android. Learn on any device, sync your progress across platforms, and take your education with you wherever you go.",
  },
  {
    question: "How can I become an avatar creator?",
    answer: "If you're an educator, expert, or creator interested in licensing your avatar, click on 'Become an Avatar Creator' to learn more about our licensing program, requirements, and earning potential.",
  },
  {
    question: "Is my learning data private?",
    answer: "Yes. We take privacy seriously. Your learning data is encrypted and never shared with third parties. You have full control over your data and can delete it at any time.",
  },
  {
    question: "What's the difference between free and premium?",
    answer: "Free users get access to select curriculum and avatars with limited content. Premium members get unlimited access to all avatars, curriculum, and formats (videos, podcasts, slides, documents) with offline downloads and priority support.",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about personaLearn
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200 last:border-0">
                <AccordionTrigger className="text-left hover:text-pink-600 transition-colors">
                  <span className="text-lg">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-gray-600 leading-relaxed pt-2">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="text-pink-600 hover:text-pink-700 font-semibold">
            Contact Support →
          </button>
        </div>
      </div>
    </section>
  );
}