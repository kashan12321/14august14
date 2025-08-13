import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const History = () => {
  const timelineEvents = [
    {
      year: "1930",
      title: "Allama Iqbal's Vision",
      description: "Allama Iqbal delivered the historic Allahabad Address, proposing the idea of a separate nation for Muslims of the Indian subcontinent.",
      importance: "The intellectual foundation of Pakistan was laid.",
      image: "🌟"
    },
    {
      year: "1940",
      title: "Lahore Resolution",
      description: "The All-India Muslim League passed the Lahore Resolution, formally demanding the creation of independent Muslim states.",
      importance: "The political foundation for Pakistan's creation.",
      image: "📜"
    },
    {
      year: "1946",
      title: "Direct Action Day",
      description: "The Muslim League called for Direct Action Day to demand Pakistan, demonstrating the determination of Muslims.",
      importance: "Showed the resolve of Muslims for a separate homeland.",
      image: "✊"
    },
    {
      year: "August 14, 1947",
      title: "Independence Day",
      description: "Pakistan gained independence from British rule. Quaid-e-Azam became the first Governor-General of Pakistan.",
      importance: "The birth of Pakistan as a sovereign nation.",
      image: "🇵🇰"
    },
    {
      year: "August 14, 1947",
      title: "First Flag Hoisting",
      description: "The green and white flag with crescent and star was hoisted at the Governor General's residence in Karachi.",
      importance: "Symbol of freedom and new beginning.",
      image: "🏛️"
    }
  ];

  const reasons = [
    {
      category: "Religious Freedom",
      points: [
        "Muslims wanted to practice Islam freely without interference",
        "Protection of Islamic culture and traditions",
        "Establishment of Islamic system of governance"
      ]
    },
    {
      category: "Political Representation",
      points: [
        "Muslims were underrepresented in democratic processes",
        "Fear of Hindu majority dominance in united India",
        "Need for Muslim political leadership and autonomy"
      ]
    },
    {
      category: "Cultural Identity",
      points: [
        "Preservation of Urdu language and literature",
        "Protection of Muslim customs and way of life",
        "Separate educational system based on Islamic values"
      ]
    },
    {
      category: "Economic Opportunities",
      points: [
        "Equal economic opportunities for Muslims",
        "Control over resources in Muslim-majority areas",
        "Development of Muslim-led institutions and businesses"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text animate-fade-in">
            History of Pakistan
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 urdu-text">
            پاکستان کی تاریخ
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed">
            The journey from dream to reality - How the vision of great leaders 
            like Allama Iqbal and Quaid-e-Azam Muhammad Ali Jinnah created Pakistan
          </p>
        </div>
      </section>

      {/* Visionaries Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            The Visionaries
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 hover:shadow-xl transition-all duration-300 patriotic-pulse">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 pakistan-gradient rounded-full flex items-center justify-center text-6xl">
                  🌟
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Allama Iqbal - The Dreamer
                </h3>
                <h4 className="text-xl mb-4 urdu-text">علامہ اقبال - خواب دیکھنے والا</h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Dr. Sir Muhammad Iqbal was a philosopher, poet, and politician who first 
                  conceived the idea of a separate nation for Muslims in 1930. His Allahabad 
                  Address laid the intellectual foundation for Pakistan.
                </p>
                <blockquote className="italic text-primary border-l-4 border-accent pl-4">
                  "The ultimate aim of Islam is to cultivate humanity as a whole"
                </blockquote>
              </div>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-all duration-300 patriotic-pulse">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 gold-gradient rounded-full flex items-center justify-center text-6xl">
                  👨‍⚖️
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Quaid-e-Azam - The Architect
                </h3>
                <h4 className="text-xl mb-4 urdu-text">قائد اعظم - معمار پاکستان</h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Muhammad Ali Jinnah transformed Iqbal's dream into reality through his 
                  exceptional leadership, legal expertise, and unwavering determination. 
                  He led the Pakistan movement to success.
                </p>
                <blockquote className="italic text-primary border-l-4 border-accent pl-4">
                  "Pakistan not only means freedom and independence but also a particular type of Islamic life"
                </blockquote>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Reasons for Separation */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Why India and Pakistan Separated
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <h3 className="text-xl font-semibold text-primary mb-4 text-center">
                  {reason.category}
                </h3>
                <ul className="space-y-3">
                  {reason.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start space-x-2 text-sm">
                      <span className="text-accent mt-1">•</span>
                      <span className="text-muted-foreground leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Timeline to Independence
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full pakistan-gradient rounded-full" />
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-2xl">{event.image}</span>
                        <Badge className="pakistan-gradient text-white">
                          {event.year}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold text-primary mb-3">
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {event.description}
                      </p>
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <p className="text-sm text-primary font-medium">
                          Importance: {event.importance}
                        </p>
                      </div>
                    </Card>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 pakistan-gradient rounded-full border-4 border-white patriotic-pulse" />
                  
                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 pakistan-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 glow-text">
            The Legacy Lives On
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-12">
            Today, Pakistan stands as a proud nation of over 230 million people, 
            continuing the vision of its founders while making progress in technology, 
            science, sports, and culture on the global stage.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">230M+</div>
              <div className="text-white/80">Population</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">76+</div>
              <div className="text-white/80">Years of Independence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-white/80">Provinces</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default History;