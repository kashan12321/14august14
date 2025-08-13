import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Nuclear = () => {
  const timeline = [
    {
      year: "1974",
      title: "India's Nuclear Test",
      description: "India conducted its first nuclear test 'Smiling Buddha', creating a security threat for Pakistan",
      impact: "Pakistan realized the need for nuclear deterrence",
      icon: "⚠️"
    },
    {
      year: "1976",
      title: "Dr. Abdul Qadeer Khan Joins",
      description: "Dr. A.Q. Khan joined Pakistan's nuclear program and established Kahuta Research Laboratories",
      impact: "Brought crucial uranium enrichment technology to Pakistan",
      icon: "🔬"
    },
    {
      year: "1983-1990",
      title: "Uranium Enrichment Program",
      description: "Pakistan developed uranium enrichment capabilities and completed nuclear weapon design",
      impact: "Pakistan achieved nuclear weapon capability",
      icon: "⚙️"
    },
    {
      year: "May 28, 1998",
      title: "Chagai-I Nuclear Tests",
      description: "Pakistan conducted its first nuclear tests in Chagai, Balochistan, becoming the 7th nuclear power",
      impact: "Pakistan demonstrated nuclear capability to the world",
      icon: "💥"
    },
    {
      year: "May 30, 1998",
      title: "Chagai-II Tests",
      description: "Pakistan conducted additional nuclear tests, confirming its nuclear deterrent capability",
      impact: "Established credible nuclear deterrence",
      icon: "🎯"
    }
  ];

  const keyFigures = [
    {
      name: "Dr. Abdul Qadeer Khan",
      title: "Father of Pakistan's Nuclear Program",
      contribution: "Brought uranium enrichment technology and led the nuclear weapons program",
      legacy: "Made Pakistan a nuclear power and achieved strategic balance in South Asia",
      achievement: "Developed gas centrifuge technology for uranium enrichment",
      honor: "Nishan-e-Imtiaz"
    },
    {
      name: "Munir Ahmad Khan",
      title: "Founding Chairman PAEC",
      contribution: "Established Pakistan Atomic Energy Commission and nuclear infrastructure",
      legacy: "Laid the foundation of Pakistan's nuclear program",
      achievement: "Built nuclear reactors and trained nuclear scientists",
      honor: "Hilal-e-Imtiaz"
    },
    {
      name: "Dr. Samar Mubarakmand",
      title: "Chief Scientist Chagai Tests",
      contribution: "Led the team that conducted successful nuclear tests at Chagai",
      legacy: "Made the nuclear tests successful and demonstrated Pakistan's capability",
      achievement: "Successfully conducted nuclear tests in challenging conditions",
      honor: "Sitara-e-Imtiaz"
    }
  ];

  const nuclearFacts = [
    {
      category: "Strategic Balance",
      fact: "Deterrence Theory",
      detail: "Nuclear weapons prevented major wars in South Asia",
      icon: "⚖️"
    },
    {
      category: "Technology",
      fact: "Indigenous Development",
      detail: "Pakistan developed nuclear technology domestically",
      icon: "🛠️"
    },
    {
      category: "Peaceful Uses",
      fact: "Nuclear Energy",
      detail: "Nuclear technology used for electricity generation",
      icon: "⚡"
    },
    {
      category: "Security",
      fact: "Command Authority",
      detail: "Strong command and control system for nuclear assets",
      icon: "🔒"
    },
    {
      category: "Medical",
      fact: "Nuclear Medicine",
      detail: "Nuclear technology used in medical treatments",
      icon: "🏥"
    },
    {
      category: "Research",
      fact: "Scientific Advancement",
      detail: "Nuclear research contributed to scientific progress",
      icon: "🔬"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Glowing Mountains */}
      <section className="py-32 relative overflow-hidden pakistan-gradient">
        {/* Animated nuclear symbols */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl opacity-20 patriotic-pulse"
              style={{
                left: `${15 + i * 12}%`,
                top: `${20 + (i % 4) * 20}%`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              ⚛️
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text animate-fade-in">
            Pakistan Nuclear Power
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 urdu-text">
            پاکستان ایٹمی طاقت
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8">
            The remarkable journey of how Pakistan became a nuclear power and achieved strategic balance in South Asia
          </p>
          <Badge className="bg-white/20 text-white text-lg px-6 py-3 patriotic-pulse">
            28 May 1998 - Historic Achievement
          </Badge>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            How Pakistan Became a Nuclear Power
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-6">
                The Strategic Necessity
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                After India's nuclear test in 1974, Pakistan faced an existential threat. The country 
                needed to develop nuclear capability to maintain strategic balance and ensure its survival 
                as an independent nation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Under the visionary leadership of scientists like Dr. Abdul Qadeer Khan and with 
                unwavering national determination, Pakistan achieved nuclear capability in just over 
                two decades, becoming the first Islamic nuclear power.
              </p>
            </div>
            <div className="text-center">
              <div className="w-64 h-64 mx-auto pakistan-gradient rounded-full flex items-center justify-center text-8xl patriotic-pulse">
                ⚛️
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Nuclear Program Timeline
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full pakistan-gradient rounded-full" />
            
            <div className="space-y-12">
              {timeline.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-3xl">{event.icon}</span>
                        <Badge className="pakistan-gradient text-white text-lg">
                          {event.year}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-semibold text-primary mb-3">
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {event.description}
                      </p>
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <p className="text-sm text-accent font-medium">
                          Impact: {event.impact}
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

      {/* Key Figures */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Heroes of Nuclear Program
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {keyFigures.map((figure, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105 patriotic-pulse">
                <div className="w-24 h-24 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                  🏆
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {figure.name}
                </h3>
                <h4 className="text-lg font-semibold text-accent mb-4">
                  {figure.title}
                </h4>
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                  {figure.contribution}
                </p>
                <div className="space-y-3">
                  <div className="bg-primary/10 rounded-lg p-3">
                    <p className="text-xs text-primary font-medium">
                      Achievement: {figure.achievement}
                    </p>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-3">
                    <p className="text-xs text-accent font-medium">
                      Legacy: {figure.legacy}
                    </p>
                  </div>
                  <Badge className="gold-gradient text-white">
                    {figure.honor}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chagai Mountains Section */}
      <section className="py-20 relative overflow-hidden hero-gradient text-white">
        {/* Glowing effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 glow-text">
            Chagai Mountains - Historic Site
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-12">
            On May 28, 1998, the Chagai mountains in Balochistan witnessed history when Pakistan 
            conducted its nuclear tests, making it the 7th nuclear power and the first Islamic nuclear state.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">7th</div>
              <div className="text-white/80">Nuclear Power</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">1st</div>
              <div className="text-white/80">Islamic Nuclear State</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">5</div>
              <div className="text-white/80">Nuclear Tests</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">11</div>
              <div className="text-white/80">Minutes Duration</div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuclear Applications */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Peaceful Uses of Nuclear Technology
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nuclearFacts.map((fact, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 patriotic-pulse">
                <div className="text-center">
                  <div className="text-4xl mb-4">{fact.icon}</div>
                  <div className="text-sm text-accent font-medium mb-2 uppercase tracking-wide">
                    {fact.category}
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-3">
                    {fact.fact}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 pakistan-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 glow-text">
            Nuclear Legacy & Future
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-12">
            Pakistan's nuclear program has not only provided strategic deterrence but also contributed 
            to peaceful applications including electricity generation, medical treatments, and scientific research. 
            The program continues to serve Pakistan's national interests while maintaining responsible stewardship.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-white mb-4">Security</h3>
              <p className="text-white/80">
                Strong command and control systems ensure nuclear security
              </p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-white mb-4">Energy</h3>
              <p className="text-white/80">
                Nuclear power plants contributing to national electricity grid
              </p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 text-center">
              <div className="text-5xl mb-4">🧬</div>
              <h3 className="text-xl font-bold text-white mb-4">Medicine</h3>
              <p className="text-white/80">
                Nuclear medicine helping in cancer treatment and diagnosis
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Nuclear;