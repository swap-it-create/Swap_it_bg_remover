import { Link, useLocation } from 'react-router-dom';
import { Scissors, User } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Navbar() {
    const location = useLocation();
    const isDashboard = location.pathname.includes('/dashboard');

    return (
        <nav className="w-full border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-primary/20 hover:bg-primary/30 transition-colors p-2 rounded-lg">
                            <Scissors className="h-6 w-6 text-primary" />
                        </div>
                        <span className="font-serif font-black text-xl tracking-tight hidden sm:block">Swap Cut</span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        {!isDashboard && (
                            <div className="hidden md:flex space-x-8 mr-4">
                                <a href="/#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
                                <a href="/#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
                                <a href="/#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
                            </div>
                        )}

                        <Link to="/upload">
                            <Button variant="ghost" className="hidden sm:inline-flex hover:bg-white/5">Remove Background</Button>
                        </Link>

                        <Link to="/dashboard">
                            <Button className="shadow-[0_0_15px_rgba(255,87,34,0.3)] hover:shadow-[0_0_20px_rgba(255,87,34,0.5)]">
                                <User className="w-4 h-4 mr-2" />
                                Login
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
