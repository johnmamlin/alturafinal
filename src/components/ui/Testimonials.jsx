import { useState } from 'react';
import GlassSurface from '../ui/GlassSurface';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Kimani",
      position: "County Health Director",
      organization: "Nairobi County Government",
      content: "Altura Health Strategies transformed our primary healthcare delivery system. Their evidence-based approach and deep understanding of local health systems helped us achieve a 40% improvement in patient outcomes within 6 months.",
      rating: 5,
      avatar: "/altura-strategies/images/avatar1.jpg"
    },
    {
      id: 2,
      name: "John Mwaura",
      position: "Program Manager",
      organization: "Global Health Initiative",
      content: "Working with Altura has been exceptional. Their expertise in health technology integration and policy implementation helped us scale our maternal health programs across 5 counties with measurable impact.",
      rating: 5,
      avatar: "/altura-strategies/images/avatar2.jpg"
    },
    {
      id: 3,
      name: "Grace Achieng",
      position: "CEO",
      organization: "Rural Health Network",
      content: "The strategic guidance and capacity building provided by Altura Health Strategies has been invaluable. They bring both clinical expertise and practical policy knowledge that's rare to find.",
      rating: 5,
      avatar: "/altura-strategies/images/avatar3.jpg"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-4">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-300 font-medium">Client Success Stories</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our Partners Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real impact from real partnerships across African healthcare systems
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <GlassSurface className="p-8 md:p-12 border border-white/10 hover:border-white/20 transition-all duration-300">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6 text-teal-500/20">
              <Quote className="w-16 h-16" />
            </div>

            {/* Testimonial Content */}
            <div className="relative z-10">
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 font-light">
                "{testimonials[currentIndex].content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonials[currentIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonials[currentIndex].position}
                  </div>
                  <div className="text-teal-400 text-sm">
                    {testimonials[currentIndex].organization}
                  </div>
                </div>
              </div>
            </div>
          </GlassSurface>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 text-white group-hover:text-teal-400 transition-colors" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-teal-400 w-8'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors group"
            >
              <ArrowRight className="w-5 h-5 text-white group-hover:text-teal-400 transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
