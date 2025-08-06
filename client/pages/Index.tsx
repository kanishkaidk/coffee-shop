import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { BookOpen, Coffee, Droplets, Feather } from 'lucide-react';

export default function Index() {
  return (
    <div className="min-h-screen bg-background film-grain">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background/90 z-20" />
        
        {/* Background Video */}
        <div className="absolute inset-0 overflow-hidden">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-40 sepia-[0.3] contrast-[1.2] saturate-[0.8]"
          >
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 z-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-gold-400/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-30 text-center space-y-8 px-6 max-w-4xl mx-auto">
          <div className="space-y-4">
            <h1 className="font-display text-6xl md:text-8xl font-light text-primary leading-tight tracking-wider text-shadow-warm">
              Wistwood Coffee
            </h1>
            <p className="font-poetry text-xl md:text-2xl text-gold-400 max-w-2xl mx-auto leading-relaxed">
              "A sanctuary for stories brewed in silence"
            </p>
          </div>
          
          <div className="space-y-6">
            <p className="font-sans text-cream-200 max-w-xl mx-auto leading-relaxed text-lg opacity-90">
              Sip. Read. Rain. Repeat.
            </p>
            <p className="font-sans text-muted-foreground max-w-2xl mx-auto leading-relaxed text-sm">
              Where autumn leaves dance through window panes and every cup holds 
              the whisper of stories yet untold.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button 
              size="lg" 
              className="bg-gold-500/20 border border-gold-400/30 text-gold-300 hover:bg-gold-500/30 hover:border-gold-400/50 backdrop-blur-sm font-sans uppercase tracking-widest text-xs py-6 px-8 transition-all duration-300"
            >
              Enter the Café
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-cream-200/30 text-cream-200 hover:bg-cream-200/10 hover:border-cream-200/50 backdrop-blur-sm font-sans uppercase tracking-widest text-xs py-6 px-8 transition-all duration-300"
            >
              Our Story in Whispers
            </Button>
          </div>
        </div>
      </section>

      {/* Poetry Section */}
      <section className="py-32 bg-gradient-to-b from-background to-charcoal-800">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="font-display text-4xl md:text-5xl font-light text-gold-400 leading-tight">
                  On Rainy Mornings,<br />
                  <span className="text-cream-200">the Coffee Whispers Back</span>
                </h2>
                <div className="space-y-4 text-muted-foreground font-poetry text-lg leading-loose">
                  <p>
                    "In the heart of autumn's embrace, where leather-bound dreams 
                    meet the gentle percussion of raindrops against aged glass..."
                  </p>
                  <p>
                    "Here, time moves like honey through old manuscripts, 
                    and every sip carries the weight of unspoken verses."
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gold-400">
                    <Feather className="h-4 w-4" />
                    <span className="font-sans text-xs uppercase tracking-wider">Hand-Crafted Verses</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    Each cup is poetry in motion, a story waiting to unfold with every gentle pour.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gold-400">
                    <BookOpen className="h-4 w-4" />
                    <span className="font-sans text-xs uppercase tracking-wider">Literary Sanctuary</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    Where worn pages find new life, and quiet contemplation becomes communion.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gold-400">
                    <Droplets className="h-4 w-4" />
                    <span className="font-sans text-xs uppercase tracking-wider">Autumn's Echo</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    Every drop captures the melancholy beauty of October afternoons.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gold-400">
                    <Coffee className="h-4 w-4" />
                    <span className="font-sans text-xs uppercase tracking-wider">Whispered Warmth</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                    Where solitude becomes solace, and silence speaks volumes.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-br from-charcoal-700/50 to-forest-800/50 rounded-lg overflow-hidden border border-gold-400/20">
                <img 
                  src="https://images.unsplash.com/photo-1481833761820-0509d3217039?w=600&h=800&fit=crop&crop=center"
                  alt="Cozy coffee shop corner with warm lighting and books"
                  className="w-full h-full object-cover sepia-[0.2] contrast-[1.1] saturate-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Whispers */}
      <section className="py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center space-y-6 mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-light text-gold-400 leading-tight">
              Autumnal Elixirs
            </h2>
            <p className="font-poetry text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              "Each blend is a chapter, each cup a verse in the endless poem of November rain..."
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6 text-center group">
              <div className="aspect-square bg-gradient-to-br from-charcoal-700/50 to-forest-800/50 rounded-lg overflow-hidden border border-gold-400/20 group-hover:border-gold-400/40 transition-colors duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=400&h=400&fit=crop&crop=center"
                  alt="Dark espresso with golden crema"
                  className="w-full h-full object-cover sepia-[0.3] contrast-[1.2] saturate-[0.8] group-hover:saturate-[1] transition-all duration-300"
                />
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-xl font-medium text-gold-400">Midnight Scholar</h3>
                <p className="text-sm text-muted-foreground font-poetry leading-relaxed">
                  "Dark as ancient ink, rich as forgotten stories. 
                  An espresso for those who find beauty in shadows."
                </p>
              </div>
            </div>
            
            <div className="space-y-6 text-center group">
              <div className="aspect-square bg-gradient-to-br from-charcoal-700/50 to-forest-800/50 rounded-lg overflow-hidden border border-gold-400/20 group-hover:border-gold-400/40 transition-colors duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop&crop=center"
                  alt="Autumn spiced latte with foam art"
                  className="w-full h-full object-cover sepia-[0.3] contrast-[1.2] saturate-[0.8] group-hover:saturate-[1] transition-all duration-300"
                />
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-xl font-medium text-gold-400">Hazel Mocha Whisper</h3>
                <p className="text-sm text-muted-foreground font-poetry leading-relaxed">
                  "Where chocolate meets autumn's embrace. 
                  Steamed oat milk carrying whispers of cinnamon dreams."
                </p>
              </div>
            </div>
            
            <div className="space-y-6 text-center group">
              <div className="aspect-square bg-gradient-to-br from-charcoal-700/50 to-forest-800/50 rounded-lg overflow-hidden border border-gold-400/20 group-hover:border-gold-400/40 transition-colors duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop&crop=center"
                  alt="Herbal tea with steam rising"
                  className="w-full h-full object-cover sepia-[0.3] contrast-[1.2] saturate-[0.8] group-hover:saturate-[1] transition-all duration-300"
                />
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-xl font-medium text-gold-400">Poet's Earl Grey</h3>
                <p className="text-sm text-muted-foreground font-poetry leading-relaxed">
                  "Bergamot and black tea dance like words on weathered pages. 
                  A favorite among wandering souls."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Poetry */}
      <section className="py-32 bg-gradient-to-b from-charcoal-800 to-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] bg-gradient-to-br from-charcoal-700/50 to-forest-800/50 rounded-lg overflow-hidden border border-gold-400/20">
                <img 
                  src="https://images.unsplash.com/photo-1481833761820-0509d3217039?w=600&h=750&fit=crop&crop=center"
                  alt="Person writing in journal by candlelight"
                  className="w-full h-full object-cover sepia-[0.2] contrast-[1.1] saturate-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800/70 via-transparent to-transparent" />
              </div>
            </div>
            
            <div className="space-y-8 order-1 lg:order-2">
              <h2 className="font-display text-4xl md:text-5xl font-light text-gold-400 leading-tight">
                Where Every Page<br />
                <span className="text-cream-200">Finds Its Voice</span>
              </h2>
              <div className="space-y-6 text-muted-foreground font-poetry text-lg leading-loose">
                <p>
                  "Born from the rhythm of falling rain and fading ink, 
                  Wistwood is more than a coffee shop..."
                </p>
                <p>
                  "We are the pause between thoughts, the comma in life's 
                  endless sentence. Where stories find their home, and 
                  every cup holds tomorrow's possibilities."
                </p>
              </div>
              <Button 
                variant="outline"
                className="border-gold-400/30 text-gold-400 hover:bg-gold-400/10 hover:border-gold-400/50 backdrop-blur-sm font-sans uppercase tracking-widest text-xs py-6 px-8 transition-all duration-300"
              >
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
