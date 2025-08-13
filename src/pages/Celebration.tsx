import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const Celebration = () => {
  const [userWish, setUserWish] = useState('');
  const [userName, setUserName] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const { toast } = useToast();

  const pakistanProvinces = [
    { name: 'Punjab', capital: 'Lahore', info: 'Most populous province' },
    { name: 'Sindh', capital: 'Karachi', info: 'Economic hub of Pakistan' },
    { name: 'Khyber Pakhtunkhwa', capital: 'Peshawar', info: 'Gateway to Central Asia' },
    { name: 'Balochistan', capital: 'Quetta', info: 'Largest province by area' },
    { name: 'Gilgit-Baltistan', capital: 'Gilgit', info: 'Mountain region' },
    { name: 'Azad Kashmir', capital: 'Muzaffarabad', info: 'Beautiful valleys' }
  ];

  const quizQuestions = [
    {
      question: "When did Pakistan gain independence?",
      options: ["14 August 1947", "15 August 1947", "16 August 1947", "14 July 1947"],
      correct: 0
    },
    {
      question: "Who was the first Governor-General of Pakistan?",
      options: ["Liaquat Ali Khan", "Muhammad Ali Jinnah", "Khwaja Nazimuddin", "Ghulam Muhammad"],
      correct: 1
    },
    {
      question: "What is Pakistan's national language?",
      options: ["Punjabi", "English", "Urdu", "Sindhi"],
      correct: 2
    },
    {
      question: "Which mountain in Pakistan is the world's second highest?",
      options: ["Nanga Parbat", "K2", "Broad Peak", "Gasherbrum I"],
      correct: 1
    },
    {
      question: "Pakistan won the Cricket World Cup in which year?",
      options: ["1987", "1992", "1996", "1999"],
      correct: 1
    },
    {
      question: "What does the white part of Pakistan's flag represent?",
      options: ["Peace", "Religious minorities", "Snow-capped mountains", "Unity"],
      correct: 1
    },
    {
      question: "Which city is known as the 'City of Gardens'?",
      options: ["Karachi", "Islamabad", "Lahore", "Faisalabad"],
      correct: 2
    },
    {
      question: "Pakistan became a nuclear power in which year?",
      options: ["1996", "1997", "1998", "1999"],
      correct: 2
    }
  ];

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName && userWish) {
      toast({
        title: "Wish Submitted! 🇵🇰",
        description: `Thank you ${userName} for your Independence Day wishes!`,
      });
      setUserName('');
      setUserWish('');
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex.toString());
    
    if (answerIndex === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer('');
      } else {
        setShowResults(true);
      }
    }, 1000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setSelectedAnswer('');
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Celebration */}
      <section className="py-20 hero-gradient text-white relative overflow-hidden">
        {/* Animated Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Confetti */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: i % 2 === 0 ? '#006600' : '#FFD700',
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
          
          {/* Floating Flags */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute text-4xl float-animation`}
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 30}%`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              🇵🇰
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 glow-text animate-fade-in">
            Celebration Time!
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 patriotic-pulse">
            Happy Independence Day Pakistan! 🇵🇰
          </h2>
          <h3 className="text-3xl md:text-4xl font-semibold mb-8 urdu-text">
            پاکستان زندہ باد
          </h3>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed">
            Join us in celebrating 76+ years of freedom, unity, and progress!
          </p>
        </div>
      </section>

      {/* User Wishes Form */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Share Your Independence Day Wishes
          </h2>
          <Card className="p-8 patriotic-pulse">
            <form onSubmit={handleWishSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Your Name
                </label>
                <Input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="text-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Your Independence Day Message
                </label>
                <Textarea
                  value={userWish}
                  onChange={(e) => setUserWish(e.target.value)}
                  placeholder="Share your wishes for Pakistan..."
                  rows={4}
                  required
                  className="text-lg"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full pakistan-gradient text-white hover:scale-105 transition-transform"
              >
                Submit Your Wish 🇵🇰
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Interactive Pakistan Map */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Interactive Pakistan Map
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pakistanProvinces.map((province, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
                <div className="text-center">
                  <div className="w-16 h-16 pakistan-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-2xl text-white">🏛️</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {province.name}
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    Capital: <span className="font-semibold">{province.capital}</span>
                  </p>
                  <Badge className="gold-gradient text-white">
                    {province.info}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pakistan Knowledge Quiz */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-primary mb-16">
            Test Your Pakistan Knowledge
          </h2>
          
          {!showResults ? (
            <Card className="p-8">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-muted-foreground">
                    Question {currentQuestion + 1} of {quizQuestions.length}
                  </span>
                  <span className="text-sm text-primary font-semibold">
                    Score: {score}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="pakistan-gradient h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-primary mb-8">
                {quizQuestions[currentQuestion].question}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quizQuestions[currentQuestion].options.map((option, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== ''}
                    className={`p-4 text-left h-auto transition-all duration-300 ${
                      selectedAnswer === index.toString() 
                        ? index === quizQuestions[currentQuestion].correct
                          ? 'bg-green-100 border-green-500 text-green-700'
                          : 'bg-red-100 border-red-500 text-red-700'
                        : 'hover:scale-105'
                    }`}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </Card>
          ) : (
            <Card className="p-8 text-center">
              <div className="text-6xl mb-6">
                {score >= 6 ? '🏆' : score >= 4 ? '👏' : '📚'}
              </div>
              <h3 className="text-3xl font-bold text-primary mb-4">
                Quiz Complete!
              </h3>
              <p className="text-xl mb-6">
                You scored <span className="font-bold text-accent">{score}</span> out of <span className="font-bold">{quizQuestions.length}</span>
              </p>
              <div className="mb-8">
                {score >= 6 && (
                  <Badge className="gold-gradient text-white text-lg px-4 py-2">
                    🌟 Pakistan Knowledge Expert! 🌟
                  </Badge>
                )}
                {score >= 4 && score < 6 && (
                  <Badge className="pakistan-gradient text-white text-lg px-4 py-2">
                    👍 Good Knowledge of Pakistan!
                  </Badge>
                )}
                {score < 4 && (
                  <Badge variant="outline" className="text-lg px-4 py-2">
                    📖 Keep Learning About Pakistan!
                  </Badge>
                )}
              </div>
              <Button onClick={resetQuiz} size="lg" className="pakistan-gradient text-white">
                Take Quiz Again
              </Button>
            </Card>
          )}
        </div>
      </section>

      {/* Celebration Gallery */}
      <section className="py-20 pakistan-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-16 glow-text">
            Celebration Highlights
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 text-center">
              <div className="text-6xl mb-4">🎆</div>
              <h3 className="text-xl font-bold text-white mb-4">Fireworks Shows</h3>
              <p className="text-white/80">
                Spectacular firework displays light up the sky across Pakistan
              </p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 text-center">
              <div className="text-6xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold text-white mb-4">Flag Ceremonies</h3>
              <p className="text-white/80">
                Official flag hoisting ceremonies at government buildings
              </p>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 text-center">
              <div className="text-6xl mb-4">🎊</div>
              <h3 className="text-xl font-bold text-white mb-4">Cultural Events</h3>
              <p className="text-white/80">
                Traditional music, dance, and cultural performances
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Celebration;