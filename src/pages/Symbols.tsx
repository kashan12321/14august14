import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2 } from 'lucide-react';

const Symbols = () => {
  const [isAnthemPlaying, setIsAnthemPlaying] = useState(false);

  const nationalSymbols = [
    {
      title: "National Bird",
      name: "Chukar Partridge",
      urdu: "چکور",
      description: "The Chukar Partridge is known for its distinctive call and beautiful plumage. It represents the free spirit of Pakistan.",
      facts: ["Found in mountainous regions", "Symbol of beauty and grace", "Lives in flocks showing unity"],
      emoji: "🐦",
      animation: "float-animation"
    },
    {
      title: "National Animal",
      name: "Markhor",
      urdu: "مارخور",
      description: "The Markhor is a magnificent wild goat with impressive twisted horns, representing strength and resilience.",
      facts: ["Pakistan's national animal since 1969", "Means 'snake-eater' in Persian", "Symbol of courage and determination"],
      emoji: "🐐",
      animation: "patriotic-pulse"
    },
    {
      title: "National Sport",
      name: "Field Hockey",
      urdu: "فیلڈ ہاکی",
      description: "Field Hockey has been Pakistan's most successful sport with multiple Olympic and World Cup victories.",
      facts: ["4 Olympic Gold medals", "4 World Cup victories", "Dominated the sport in 1960s-80s"],
      emoji: "🏑",
      animation: "float-animation"
    },
    {
      title: "National TV",
      name: "Pakistan Television (PTV)",
      urdu: "پی ٹی وی",
      description: "PTV has been the voice of Pakistan since 1964, bringing the nation together through entertainment and news.",
      facts: ["Started broadcasting in 1964", "First TV channel of Pakistan", "Promoted national unity and culture"],
      emoji: "📺",
      animation: "patriotic-pulse"
    }
  ];

  const funFacts = [
    {
      category: "Geography",
      fact: "K2 - World's 2nd Tallest Mountain",
      detail: "8,611 meters (28,251 feet) in the Karakoram range",
      icon: "🏔️"
    },
    {
      category: "Cities",
      fact: "Karachi - Largest City",
      detail: "Over 16 million population, major port city",
      icon: "🏙️"
    },
    {
      category: "Rivers",
      fact: "River Indus - Longest River",
      detail: "3,180 km long, lifeblood of Pakistan",
      icon: "🌊"
    },
    {
      category: "Desert",
      fact: "Thar Desert",
      detail: "One of the world's largest deserts",
      icon: "🏜️"
    },
    {
      category: "Language",
      fact: "Urdu - National Language",
      detail: "Spoken and understood nationwide",
      icon: "📖"
    },
    {
      category: "Currency",
      fact: "Pakistani Rupee (PKR)",
      detail: "Official currency since 1947",
      icon: "💰"
    }
  ];

  const toggleAnthem = () => {
    setIsAnthemPlaying(!isAnthemPlaying);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text animate-fade-in">
            National Symbols
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 urdu-text">
            قومی علامات
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed">
            Discover the symbols that represent the spirit, culture, and identity of Pakistan
          </p>
        </div>
      </section>

      {/* National Anthem Section */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="p-8 pakistan-gradient text-white">
            <h2 className="text-3xl font-bold mb-6">
              National Anthem - Qaumi Tarana
            </h2>
            <h3 className="text-2xl mb-6 urdu-text">
              قومی ترانہ
            </h3>
            
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 mb-8">
              <div className="text-lg leading-relaxed mb-4">
                <p className="mb-2">Pak sarzameen shad bad</p>
                <p className="mb-2">Kishwar-e-haseen shad bad</p>
                <p className="mb-2">Tu nishaan-e-azam-e-aali shaan</p>
                <p className="mb-2">Arze Pakistan!</p>
              </div>
              <div className="text-sm urdu-text opacity-90">
                پاک سرزمین شاد باد<br/>
                کشور حسین شاد باد<br/>
                تو نشان عزم عالی شان<br/>
                ارض پاکستان!
              </div>
            </div>

            <Button
              onClick={toggleAnthem}
              size="lg"
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            >
              {isAnthemPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
              <Volume2 className="w-5 h-5 mr-2" />
              {isAnthemPlaying ? 'Pause' : 'Play'} National Anthem
            </Button>
          </Card>
        </div>
      </section>

      {/* National Symbols Grid */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Our National Identity
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {nationalSymbols.map((symbol, index) => (
              <Card key={index} className={`p-8 hover:shadow-xl transition-all duration-300 group ${symbol.animation}`}>
                <div className="text-center">
                  <div className="text-8xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {symbol.emoji}
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {symbol.title}
                  </h3>
                  <h4 className="text-xl font-semibold mb-2">
                    {symbol.name}
                  </h4>
                  <h5 className="text-lg mb-4 urdu-text text-accent">
                    {symbol.urdu}
                  </h5>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {symbol.description}
                  </p>
                  <div className="space-y-2">
                    {symbol.facts.map((fact, factIndex) => (
                      <div key={factIndex} className="bg-primary/10 rounded-lg p-3">
                        <p className="text-sm text-primary font-medium">
                          • {fact}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Facts Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Fascinating Pakistan Facts
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {funFacts.map((item, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 patriotic-pulse">
                <div className="text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="text-sm text-accent font-medium mb-2 uppercase tracking-wide">
                    {item.category}
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-3">
                    {item.fact}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Background Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-8 glow-text">
            Field Hockey - Our Pride
          </h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            Pakistan's golden era in hockey brought glory to the nation with legendary players 
            who dominated world hockey for decades, making Pakistan synonymous with excellence in the sport.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">4</div>
              <div className="text-white/80">Olympic Gold Medals</div>
              <div className="text-sm text-white/60 mt-1">1960, 1968, 1984, 1994</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">4</div>
              <div className="text-white/80">World Cup Victories</div>
              <div className="text-sm text-white/60 mt-1">1971, 1978, 1982, 1994</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 glow-text">20+</div>
              <div className="text-white/80">Years of Dominance</div>
              <div className="text-sm text-white/60 mt-1">1960s - 1990s</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Symbols;