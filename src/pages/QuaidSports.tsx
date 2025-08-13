import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const QuaidSports = () => {
  const quaidQuotes = [
    {
      quote: "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve.",
      context: "Encouraging the nation to work towards progress",
      year: "1948"
    },
    {
      quote: "Think a hundred times before you take a decision, but once that decision is taken, stand by it as one man.",
      context: "On unity and determination",
      year: "1947"
    },
    {
      quote: "No nation can rise to the height of glory unless your women are side by side with you.",
      context: "On women's rights and equality",
      year: "1944"
    },
    {
      quote: "Unity, work and progress - these are the three pillars of success.",
      context: "His vision for Pakistan's future",
      year: "1947"
    }
  ];

  const cricketLegends = [
    {
      name: "Imran Khan",
      achievement: "1992 World Cup Winner",
      description: "Led Pakistan to their first and only Cricket World Cup victory",
      stats: "3,807 runs, 362 wickets in Tests",
      era: "1971-1992",
      legacy: "Captain, all-rounder, and later Prime Minister of Pakistan"
    },
    {
      name: "Wasim Akram",
      achievement: "Sultan of Swing",
      description: "Greatest left-arm fast bowler in cricket history",
      stats: "414 Test wickets, 502 ODI wickets",
      era: "1984-2003",
      legacy: "Master of reverse swing, mentor to many"
    },
    {
      name: "Javed Miandad",
      achievement: "Little Master",
      description: "Pakistan's most prolific batsman and master finisher",
      stats: "8,832 Test runs, 7,381 ODI runs",
      era: "1975-1996",
      legacy: "Known for match-winning performances under pressure"
    },
    {
      name: "Waqar Younis",
      achievement: "Toe-crusher",
      description: "Deadly fast bowler with lethal yorkers",
      stats: "373 Test wickets, 416 ODI wickets",
      era: "1989-2003",
      legacy: "Perfect partner with Wasim Akram"
    }
  ];

  const sportsAchievements = [
    {
      sport: "Cricket",
      icon: "🏏",
      achievements: [
        "1992 Cricket World Cup Champions",
        "1987 World Cup Runners-up",
        "ICC Champions Trophy 2017 Winners",
        "T20 World Cup 2009 Winners"
      ]
    },
    {
      sport: "Hockey",
      icon: "🏑",
      achievements: [
        "4 Olympic Gold Medals (1960, 1968, 1984, 1994)",
        "4 Hockey World Cup victories",
        "3 Champions Trophy wins",
        "Dominated world hockey for 30+ years"
      ]
    },
    {
      sport: "Squash",
      icon: "🎾",
      achievements: [
        "Jahangir Khan - 555 consecutive wins",
        "Jansher Khan - 8-time World Champion",
        "Dominated world squash for decades",
        "Multiple World Championship titles"
      ]
    },
    {
      sport: "Wrestling",
      icon: "🤼",
      achievements: [
        "Mohammad Bashir - Commonwealth Gold",
        "Muhammad Inam - Commonwealth Silver",
        "Strong tradition in wrestling",
        "Regular medals in Commonwealth Games"
      ]
    }
  ];

  const reasons = [
    {
      title: "Religious Freedom",
      description: "Quaid-e-Azam wanted Muslims to practice Islam freely without any restrictions or interference from other communities.",
      icon: "🕌"
    },
    {
      title: "Political Representation",
      description: "Muslims needed fair representation in government and decision-making processes, which was difficult in a Hindu-majority united India.",
      icon: "🗳️"
    },
    {
      title: "Cultural Preservation",
      description: "To preserve Islamic culture, traditions, Urdu language, and Muslim way of life from being dominated by other cultures.",
      icon: "📚"
    },
    {
      title: "Economic Justice",
      description: "Equal economic opportunities and development for Muslim-majority areas that were often neglected in united India.",
      icon: "💼"
    },
    {
      title: "Educational Rights",
      description: "Establishment of educational institutions based on Islamic principles and values for Muslim students.",
      icon: "🎓"
    },
    {
      title: "Self-Governance",
      description: "Muslims wanted to govern themselves according to Islamic principles and create a society based on Islamic values.",
      icon: "⚖️"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text animate-fade-in">
            Quaid-e-Azam & Sports
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 urdu-text">
            قائد اعظم اور کھیل
          </h2>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed">
            The vision of our founder and the sporting legacy that has made Pakistan proud on the world stage
          </p>
        </div>
      </section>

      {/* Why Quaid Wanted Independence */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Why Quaid-e-Azam Wanted Independence
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 patriotic-pulse">
                <div className="text-center">
                  <div className="text-5xl mb-4">{reason.icon}</div>
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {reason.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quaid's Quotes */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Immortal Words of Quaid-e-Azam
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {quaidQuotes.map((item, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 float-animation">
                <div className="text-center">
                  <div className="w-16 h-16 pakistan-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl text-white font-bold">"</span>
                  </div>
                  <blockquote className="text-lg italic text-primary mb-6 leading-relaxed">
                    "{item.quote}"
                  </blockquote>
                  <div className="text-sm text-muted-foreground mb-2">
                    {item.context}
                  </div>
                  <Badge className="pakistan-gradient text-white">
                    {item.year}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cricket History */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Cricket Legends of Pakistan
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {cricketLegends.map((player, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 group">
                <div className="text-center">
                  <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <span className="text-3xl">🏏</span>
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {player.name}
                  </h3>
                  <h4 className="text-lg font-semibold text-accent mb-4">
                    {player.achievement}
                  </h4>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {player.description}
                  </p>
                  <div className="bg-primary/10 rounded-lg p-4 mb-4">
                    <div className="text-sm font-medium text-primary mb-2">Career Stats:</div>
                    <div className="text-sm text-muted-foreground">{player.stats}</div>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-4 mb-4">
                    <div className="text-sm font-medium text-accent mb-2">Era:</div>
                    <div className="text-sm text-muted-foreground">{player.era}</div>
                  </div>
                  <div className="text-sm text-primary font-medium italic">
                    {player.legacy}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Gallery */}
      <section className="py-20 pakistan-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 glow-text">
            Pakistan's Sporting Glory
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sportsAchievements.map((sport, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-md border-white/20 p-6 text-center patriotic-pulse">
                <div className="text-6xl mb-4">{sport.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  {sport.sport}
                </h3>
                <div className="space-y-2">
                  {sport.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="bg-white/10 rounded-lg p-2">
                      <p className="text-sm text-white/90">
                        • {achievement}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-8">
            The Legacy Continues
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-12">
            From Quaid-e-Azam's vision of a prosperous Pakistan to our sporting heroes who have made 
            the nation proud on international stages, the spirit of excellence and determination continues 
            to inspire new generations of Pakistanis.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 patriotic-pulse">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold text-primary mb-2">World Champions</h3>
              <p className="text-muted-foreground">Multiple world titles across various sports</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 patriotic-pulse">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bold text-primary mb-2">Global Recognition</h3>
              <p className="text-muted-foreground">Pakistani athletes recognized worldwide</p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 patriotic-pulse">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-primary mb-2">Future Champions</h3>
              <p className="text-muted-foreground">Next generation carrying forward the legacy</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuaidSports;