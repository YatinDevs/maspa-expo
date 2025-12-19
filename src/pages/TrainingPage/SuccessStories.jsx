import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const SuccessStories = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Master Tailor & Entrepreneur",
      quote:
        "Before joining this program, I struggled to make ends meet as a seamstress. The advanced tailoring certification and business management training transformed my career. Today, I run my own boutique with 5 employees and earn 3x my previous income. The mentorship program helped me understand client relationships and quality standards that global brands expect.",
      achievement: "Tripled income within 2 years",
    },
    {
      name: "Anjali Patel",
      role: "Senior Quality Inspector",
      quote:
        "As a homemaker returning to work after 8 years, I lacked confidence in my skills. The 6-month intensive training in garment inspection and quality control gave me not just technical knowledge but also leadership abilities. Now, I lead a team of 12 inspectors and was recently promoted for reducing defect rates by 40% in our denim division.",
      achievement: "Promoted within 18 months",
    },
    {
      name: "Sunita Devi",
      role: "Production Supervisor",
      quote:
        "Starting as a helper on the stitching line, I never imagined I'd oversee an entire production unit. The company's upskilling initiatives and English communication classes helped me break barriers. Last quarter, my team achieved 98% on-time delivery for a major European client - a first in our factory's history!",
      achievement: "Led record-breaking production",
    },
    {
      name: "Meena Kaur",
      role: "Pattern Making Specialist",
      quote:
        "The digital pattern-making course revolutionized my approach to design. Learning CAD systems allowed me to reduce material waste by 15% while improving fit accuracy. My designs are now being used for our premium export collections, and I've been selected to train new hires in sustainable pattern techniques.",
      achievement: "Pioneered waste-reduction techniques",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      {/* Header */}
      <motion.div variants={fadeIn} className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-[#436f6e]">
          Transforming Lives Through Skills
        </h2>
        <div className="flex justify-center">
          <div className="w-24 h-1.5 rounded-full bg-[#d3a070]"></div>
        </div>
        <p className="mt-6 text-[#6a7c7c] max-w-2xl mx-auto">
          Hear how our training programs have empowered women to build careers,
          start businesses, and become leaders in the garment industry.
        </p>
      </motion.div>

      {/* Testimonials Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-10"
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={fadeIn}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border-l-4 border-[#d3a070]"
          >
            <div className="flex items-start mb-6">
              <div className="w-14 h-14 rounded-full bg-[#f5f0eb] flex items-center justify-center text-2xl text-[#436f6e] font-bold mr-5 flex-shrink-0">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#436f6e]">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-[#8d8f8e] mb-1">
                  {testimonial.role}
                </p>
                <span className="inline-block px-3 py-1 text-xs font-medium bg-[#f0e7db] text-[#a07d54] rounded-full">
                  {testimonial.achievement}
                </span>
              </div>
            </div>
            <p className="text-[#6a7c7c] leading-relaxed mb-4">
              "{testimonial.quote}"
            </p>
            <div className="flex items-center text-[#c5a17f]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">
                Verified Success Story
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default SuccessStories;
