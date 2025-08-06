import { Link } from 'react-router-dom';
import { Feather, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 text-primary">
            <Feather className="h-5 w-5" />
            <span className="font-display text-xl font-light tracking-wider">Wistwood Coffee</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
            >
              Menu
            </Link>
            <Link 
              to="/about" 
              className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground/80 hover:text-primary transition-colors"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
              >
                Home
              </Link>
              <Link 
                to="/menu" 
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
              >
                Menu
              </Link>
              <Link 
                to="/about" 
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
              >
                About
              </Link>
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-primary transition-colors font-sans text-sm uppercase tracking-wider"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
