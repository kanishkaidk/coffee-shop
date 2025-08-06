import { Feather, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-primary">
              <Feather className="h-5 w-5" />
              <span className="font-display text-xl font-light tracking-wider">Wistwood Coffee</span>
            </div>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed">
              Where stories brew in silence, and every cup holds
              the whisper of autumn rain on weathered pages.
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-medium text-primary">Hours</h3>
            <div className="space-y-2 text-sm font-sans text-muted-foreground">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span>6:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>7:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>7:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-medium text-primary">Connect</h3>
            <div className="space-y-2 text-sm font-sans text-muted-foreground">
              <p>47 Wistful Woods Lane</p>
              <p>Millbrook, VT 05460</p>
              <p>(802) 555-BREW</p>
              <p>stories@wistwoodcoffee.com</p>
            </div>
            <div className="flex space-x-4 pt-2">
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm font-sans text-muted-foreground">
            © 2024 Wistwood Coffee. Where every story finds its home.
          </p>
        </div>
      </div>
    </footer>
  );
}
