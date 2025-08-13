import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import pakistanArmy from '@/assets/pakistan-army.jpg';

const Heroes = () => {
  const martyrs = [
    {
      name: "Major Raja Aziz Bhatti Shaheed",
      year: "1965",
      conflict: "Indo-Pak War 1965",
      story: "Defended the Burki area in Lahore sector for 6 continuous days against heavy enemy attacks. He refused to leave his post even when offered evacuation.",
      achievement: "Nishan-e-Haider (Highest Military Honor)",
      heroicAct: "Held strategic position at BRB Canal for 6 days, inflicting heavy casualties on enemy forces",
      legacy: "His fearless defense of Lahore became legendary in Pakistan Army",
      quote: "I will not leave my post until victory or martyrdom"
    },
    {
      name: "Pilot Officer Rashid Minhas Shaheed",
      year: "1971",
      conflict: "Training Flight Hijack",
      story: "At age 20, he was the youngest recipient of Nishan-e-Haider. When an instructor pilot tried to hijack his training aircraft to India, he chose to crash the plane rather than let it reach enemy territory.",
      achievement: "Nishan-e-Haider",
      heroicAct: "Crashed his own aircraft to prevent hijacking to enemy territory",
      legacy: "Symbol of young patriotism and ultimate sacrifice",
      quote: "I would rather die than betray my country"
    },
    {
      name: "Captain Karnal Sher Khan Shaheed",
      year: "1999",
      conflict: "Kargil War",
      story: "Led his troops with extraordinary courage in the Kargil conflict. He personally destroyed several enemy positions and bunkers before embracing martyrdom.",
      achievement: "Nishan-e-Haider",
      heroicAct: "Captured and held strategic heights against overwhelming odds",
      legacy: "Hero of Kargil, inspired entire generation of soldiers",
      quote: "The green flag of Pakistan will always fly high"
    },
    {
      name: "Lance Naik Muhammad Mahfuz Shaheed",
      year: "1971",
      conflict: "Liberation of East Pakistan",
      story: "Fought with unmatched bravery in the 1971 war. Despite being heavily outnumbered, he continued fighting until his last breath, inflicting heavy casualties on enemy forces.",
      achievement: "Nishan-e-Haider",
      heroicAct: "Fought against overwhelming enemy numbers until martyrdom",
      legacy: "Example of unwavering courage and determination",
      quote: "Pakistan Zindabad will be my last words"
    }
  ];

  const militaryValues = [
    {
      title: "Courage & Bravery",
      description: "Facing the enemy with fearless determination",
      icon: "⚔️",
      examples: ["Frontline combat", "Difficult missions", "Protecting borders"]
    },
    {
      title: "Sacrifice & Dedication",
      description: "Putting country before personal interests",
      icon: "🛡️",
      examples: ["Family separation", "Dangerous duties", "Ultimate sacrifice"]
    },
    {
      title: "Honor & Integrity",
      description: "Upholding the highest moral standards",
      icon: "🏅",
      examples: ["Truthfulness", "Loyalty to country", "Professional ethics"]
    },
    {
      title: "Service & Duty",
      description: "Committed service to the nation",
      icon: "🇵🇰",
      examples: ["Border security", "Disaster relief", "Peacekeeping"]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section 
        className="py-32 relative overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 102, 0, 0.8), rgba(0, 102, 0, 0.8)), url(${pakistanArmy})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text animate-fade-in">
            Pakistan Army Heroes
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 urdu-text">
            پاکستان آرمی کے بہادر شہید
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8">
            Honoring the brave sons of soil who sacrificed their lives for the motherland
          </p>
          <Badge className="bg-white/20 text-white text-lg px-6 py-3 patriotic-pulse">
            Our Martyrs - Our Pride
          </Badge>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-8">
            Pakistan Army's Brave Sons - Our Martyrs
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-12">
            The Pakistan Army has a glorious history of producing heroes who have defended our homeland 
            with their blood. These brave souls have written their names in golden letters in the history 
            of Pakistan with their ultimate sacrifice.
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            {militaryValues.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{value.description}</p>
                <div className="space-y-1">
                  {value.examples.map((example, exIndex) => (
                    <div key={exIndex} className="text-xs text-accent">• {example}</div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Martyrs Profiles */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Profiles of Our Heroes
          </h2>
          <div className="space-y-12">
            {martyrs.map((martyr, index) => (
              <Card key={index} className={`p-8 hover:shadow-xl transition-all duration-300 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                <div className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
                  {/* Image/Medal Section */}
                  <div className={`text-center ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                    <div className="relative group">
                      <div className="w-32 h-32 mx-auto mb-6 pakistan-gradient rounded-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform patriotic-pulse">
                        🏅
                      </div>
                      <Badge className="gold-gradient text-white text-lg px-4 py-2">
                        {martyr.achievement}
                      </Badge>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={index % 2 === 1 ? 'md:col-start-1' : ''}>
                    <div className="flex items-center space-x-4 mb-4">
                      <h3 className="text-2xl font-bold text-primary">{martyr.name}</h3>
                      <Badge className="pakistan-gradient text-white">{martyr.year}</Badge>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-accent mb-4">{martyr.conflict}</h4>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">{martyr.story}</p>
                    
                    <div className="space-y-4">
                      <div className="bg-primary/10 rounded-lg p-4">
                        <h5 className="font-semibold text-primary mb-2">Heroic Act:</h5>
                        <p className="text-sm text-muted-foreground">{martyr.heroicAct}</p>
                      </div>
                      
                      <div className="bg-accent/10 rounded-lg p-4">
                        <h5 className="font-semibold text-accent mb-2">Legacy:</h5>
                        <p className="text-sm text-muted-foreground">{martyr.legacy}</p>
                      </div>
                      
                      <blockquote className="border-l-4 border-primary pl-4 italic text-primary">
                        "{martyr.quote}"
                      </blockquote>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Army Background Animation */}
      <section className="py-20 pakistan-gradient text-white relative overflow-hidden">
        {/* Animated soldier silhouettes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute text-6xl opacity-20 float-animation"
              style={{
                left: `${20 + i * 15}%`,
                top: `${20 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.8}s`
              }}
            >
              🪖
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 glow-text">
            Tribute to All Martyrs
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-12">
            These heroes represent thousands of brave soldiers who have laid down their lives 
            for Pakistan. Their sacrifice ensures that future generations can live in freedom 
            and dignity. We salute all our martyrs - known and unknown.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">75+</div>
              <div className="text-white/80">Years of Service</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">1000s</div>
              <div className="text-white/80">Brave Martyrs</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">∞</div>
              <div className="text-white/80">Eternal Gratitude</div>
            </div>
          </div>
        </div>
      </section>

      {/* Prayer Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="p-12 patriotic-pulse">
            <h2 className="text-3xl font-bold text-primary mb-6">
              Prayer for Our Martyrs
            </h2>
            <h3 className="text-2xl mb-8 urdu-text">
              شہیدوں کے لیے دعا
            </h3>
            
            <div className="text-lg leading-relaxed text-muted-foreground mb-8">
              <p className="mb-4">
                "We remember and honor all the brave souls who sacrificed their today for our tomorrow. 
                May Allah grant them the highest ranks in Paradise."
              </p>
              <p className="urdu-text text-xl">
                اللہ تعالیٰ ہمارے تمام شہیدوں کو جنت الفردوس میں اعلیٰ مقام عطا فرمائے۔ آمین
              </p>
            </div>
            
            <div className="flex justify-center space-x-8 text-4xl">
              <span className="animate-pulse">🤲</span>
              <span className="animate-pulse" style={{ animationDelay: '0.5s' }}>💚</span>
              <span className="animate-pulse" style={{ animationDelay: '1s' }}>🇵🇰</span>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Heroes;