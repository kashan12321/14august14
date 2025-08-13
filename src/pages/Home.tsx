import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import pakistanFlag from '@/assets/pakistan-flag.jpg';
import quaidEAzam from '@/assets/quaid-original.jpg';
import fireworks from '@/assets/fireworks.jpg';

const Home = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isMuted, setIsMuted] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Countdown to next Independence Day
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let nextIndependenceDay = new Date(currentYear, 7, 14); // August 14

      // If Independence Day has passed this year, count to next year
      if (now > nextIndependenceDay) {
        nextIndependenceDay = new Date(currentYear + 1, 7, 14);
      }

      const difference = nextIndependenceDay.getTime() - now.getTime();

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleAudio = () => {
    setIsMuted(!isMuted);
    setAudioPlaying(!audioPlaying);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Flag and Fireworks */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 102, 0, 0.7), rgba(0, 102, 0, 0.7)), url(${fireworks})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Animated Flag */}
        <div className="absolute top-20 right-10 w-32 h-20 flag-wave">
          <img 
            src={pakistanFlag} 
            alt="Pakistan Flag" 
            className="w-full h-full object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Floating Firework Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-4 h-4 bg-accent rounded-full firework`}
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          ))}
        </div>

        <div className="text-center text-white z-10 max-w-6xl mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 glow-text animate-fade-in">
            Happy Independence Day
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 animate-fade-in urdu-text">
            یوم آزادی مبارک
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in">
            Celebrating the birth of our beloved nation Pakistan on 14th August 1947. 
            A day that changed the course of history and gave millions of Muslims their homeland.
          </p>
          
          {/* Audio Controls */}
          <div className="flex justify-center mb-12">
            <Button
              onClick={toggleAudio}
              variant="outline"
              size="lg"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-md"
            >
              {audioPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              <span className="ml-2">Patriotic Music</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Quaid-e-Azam Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-5xl font-bold text-primary mb-6 glow-text">
                Quaid-e-Azam Muhammad Ali Jinnah
              </h2>
              <h3 className="text-3xl font-semibold mb-6 urdu-text">
                بابائے قوم محمد علی جناح
              </h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                The founder of Pakistan, whose vision, determination, and leadership gave us our homeland. 
                His famous words "Unity, Work and Progress" continue to guide our nation towards prosperity.
              </p>
              <div className="space-y-4">
                <blockquote className="text-xl italic text-primary border-l-4 border-accent pl-6">
                  "With faith, discipline and selfless devotion to duty, 
                  there is nothing worthwhile that you cannot achieve."
                </blockquote>
                <p className="text-sm text-muted-foreground">- Quaid-e-Azam Muhammad Ali Jinnah</p>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 gold-gradient rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                <img 
                  src={quaidEAzam} 
                  alt="Quaid-e-Azam Muhammad Ali Jinnah" 
                  className="relative w-80 h-96 object-cover rounded-2xl pakistan-shadow float-animation"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Timer */}
      <section className="py-20 pakistan-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-12">
            Countdown to Next Independence Day
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <Card key={unit} className="bg-white/10 backdrop-blur-md border-white/20 patriotic-pulse">
                <div className="p-6 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-white/80 uppercase tracking-wide text-sm font-medium">
                    {unit}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            14 August 1947 - A Historic Day
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 pakistan-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1947</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Independence Achieved</h3>
              <p className="text-muted-foreground">
                After years of struggle, Pakistan gained independence from British rule, 
                becoming a sovereign nation for Muslims of the subcontinent.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">🇵🇰</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primary">First Flag Hoisted</h3>
              <p className="text-muted-foreground">
                The green and white flag with the crescent and star was hoisted for the first time, 
                symbolizing hope, progress, and unity.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 pakistan-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">✊</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Freedom Achieved</h3>
              <p className="text-muted-foreground">
                Millions of people celebrated as they were finally free to practice their religion 
                and culture in their own homeland.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;