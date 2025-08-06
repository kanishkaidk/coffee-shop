import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        <div className="container mx-auto px-6 lg:px-8 py-24">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h1 className="font-display text-4xl font-light text-primary">
              {title}
            </h1>
            <p className="text-muted-foreground font-sans leading-relaxed">
              {description}
            </p>
            <div className="pt-8">
              <p className="text-sm font-sans text-muted-foreground italic">
                This page is coming soon. Continue prompting to have us build out this section.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
