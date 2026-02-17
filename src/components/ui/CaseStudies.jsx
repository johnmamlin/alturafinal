import { useState } from 'react';
import GlassSurface from '../ui/GlassSurface';
import { ArrowRight, TrendingUp, Users, Award, Globe, Calendar } from 'lucide-react';

const CaseStudies = () => {
  const [selectedStudy, setSelectedStudy] = useState(null);

  const caseStudies = [
    {
      id: 1,
      title: "Primary Healthcare System Revitalization",
      client: "County Government Health Department",
      duration: "12 months",
      category: "System Strengthening",
      challenge: "County struggling with 60% facility coverage and poor health outcomes in rural areas",
      solution: "Comprehensive PHC system assessment, facility mapping, and implementation of community health worker program",
      results: [
        "Improved facility coverage from 60% to 85%",
        "Reduced maternal mortality by 35%",
        "Increased immunization coverage by 45%",
        "Trained 200+ community health workers"
      ],
      impact: "50,000+ beneficiaries",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "emerald"
    },
    {
      id: 2,
      title: "Health Technology Integration Project",
      client: "National Health Insurance Fund",
      duration: "8 months",
      category: "Digital Health",
      challenge: "Manual claims processing causing 30-day delays and 25% error rate",
      solution: "Designed and implemented digital health claims management system with automated verification",
      results: [
        "Reduced processing time from 30 to 3 days",
        "Decreased error rate from 25% to 3%",
        "Improved provider satisfaction by 80%",
        "Saved $2M in operational costs"
      ],
      impact: "500+ healthcare facilities",
      icon: <Globe className="w-6 h-6" />,
      color: "blue"
    },
    {
      id: 3,
      title: "Healthcare Worker Capacity Building",
      client: "International NGO Partnership",
      duration: "6 months",
      category: "Training & Development",
      challenge: "Critical shortage of skilled healthcare workers in remote regions",
      solution: "Developed and delivered specialized training programs for 150 healthcare workers",
      results: [
        "Trained 150 healthcare workers",
        "Established 3 regional training centers",
        "Created standardized training curriculum",
        "Achieved 95% certification rate"
      ],
      impact: "75,000+ patients served",
      icon: <Users className="w-6 h-6" />,
      color: "emerald"
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'System Strengthening': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Digital Health': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'Training & Development': return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      default: return 'bg-white/10 text-white border-white/30';
    }
  };

  return (
    <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-4">
            <Award className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-gray-300 font-medium">Proven Results</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Case Studies
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real-world impact through strategic healthcare interventions
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {caseStudies.map((study) => (
            <div key={study.id} className="group">
              <GlassSurface 
                className="p-6 md:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 h-full cursor-pointer"
                onClick={() => setSelectedStudy(study)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                    study.color === 'emerald' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {study.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(study.category)}`}>
                    {study.category}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                  {study.title}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{study.duration}</span>
                  </div>
                  <p className="text-gray-300 text-sm line-clamp-2">
                    {study.client}
                  </p>
                </div>

                {/* Key Result */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-semibold text-sm">
                      {study.impact} impact
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </GlassSurface>
            </div>
          ))}
        </div>

        {/* Detailed Case Study Modal */}
        {selectedStudy && (
          <div 
            className="fixed inset-0 bg-zinc-950/98 backdrop-blur-xl z-50 overflow-y-auto"
            onClick={() => setSelectedStudy(null)}
          >
            <div className="min-h-screen flex items-center justify-center p-4 py-20">
              <div 
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <GlassSurface className="p-8 md:p-12 border border-white/20">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                        {selectedStudy.title}
                      </h3>
                      <div className="flex items-center gap-4 text-gray-400">
                        <span>{selectedStudy.client}</span>
                        <span>•</span>
                        <span>{selectedStudy.duration}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedStudy(null)}
                      className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                    >
                      ×
                    </button>
                  </div>

                  {/* Content Sections */}
                  <div className="space-y-8">
                    {/* Challenge */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">The Challenge</h4>
                      <p className="text-gray-300 leading-relaxed">
                        {selectedStudy.challenge}
                      </p>
                    </div>

                    {/* Solution */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Our Solution</h4>
                      <p className="text-gray-300 leading-relaxed">
                        {selectedStudy.solution}
                      </p>
                    </div>

                    {/* Results */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Key Results</h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {selectedStudy.results.map((result, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-gray-300 text-sm">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Impact */}
                    <div className="pt-6 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-bold text-emerald-400 mb-1">
                            {selectedStudy.impact}
                          </div>
                          <div className="text-gray-400 text-sm">Total Beneficiaries</div>
                        </div>
                        <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors">
                          Start Similar Project
                        </button>
                      </div>
                    </div>
                  </div>
                </GlassSurface>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseStudies;
