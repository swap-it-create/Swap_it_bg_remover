import { ArrowRight, CheckCircle2, Zap, Shield, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { SparklesCore } from '../components/ui/sparkles';
import { ImageSequence } from '../components/ui/ImageSequence';

export default function Landing() {
    return (
        <div className="flex flex-col animate-fade-in-up w-full">
            {/* Hero Section */}
            <section className="relative pt-32 lg:pt-48 overflow-hidden w-full flex flex-col items-center justify-center">
                <div className="w-full absolute inset-0 h-full z-0 pointer-events-none">
                    <SparklesCore
                        id="tsparticlesfullpage"
                        background="transparent"
                        minSize={0.6}
                        maxSize={1.4}
                        particleDensity={100}
                        className="w-full h-full"
                        particleColor="#FFFFFF"
                        speed={1}
                    />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 opacity-50 pointer-events-none" />

                <div className="text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-black tracking-tight mb-8 leading-tight">
                        Remove backgrounds in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-primary">one click</span>
                    </h1>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                        Studio-quality cutouts for e-commerce, social, and design. No skills required. Lightning fast AI processing.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/upload">
                            <Button size="lg" className="h-14 px-8 text-lg rounded-full w-full sm:w-auto overflow-hidden relative group border hover:border-primary/50 transition-all duration-300 shadow-[0_0_20px_rgba(255,87,34,0.3)] hover:shadow-[0_0_30px_rgba(255,87,34,0.5)]">
                                <span className="relative z-10 flex items-center">
                                    Start Removing Now
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                            </Button>
                        </Link>
                        <Link to="#pricing">
                            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full w-full sm:w-auto glass hover:bg-white/5">
                                View Pricing
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Full Width Image Sequence Player */}
                <div className="mt-20 w-full relative z-20 shadow-2xl">
                    <ImageSequence
                        frameCount={104} // Set this to the number of frames in the zip
                        folderPath="/media/converting img to video" // Recommend placing extracted zip frames in public/sequence
                        fps={30} // Playback speed
                        className="w-full aspect-video border-t border-white/5"
                    />
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 relative overflow-hidden bg-white/[0.02]">
                <div className="absolute inset-0 border-b border-white/5 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why Swap Cut?</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-16 text-lg">Built for professionals who value extreme quality and speed.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Zap className="w-8 h-8 text-primary" />,
                                title: 'Lightning fast',
                                desc: 'Get your results in under 5 seconds utilizing cutting-edge edge AI models optimized for performance.'
                            },
                            {
                                icon: <CheckCircle2 className="w-8 h-8 text-emerald-500" />,
                                title: 'Perfect edges',
                                desc: 'Our AI is specifically trained to handle complex details like hair, fur, and semi-transparent objects automatically.'
                            },
                            {
                                icon: <Shield className="w-8 h-8 text-blue-500" />,
                                title: 'Enterprise secure',
                                desc: 'Your data is safe. We never store your original images. They are processed securely and immediately deleted.'
                            }
                        ].map((f, i) => (
                            <div key={i} className="p-8 rounded-3xl border border-white/5 glass hover:bg-white/5 hover:-translate-y-1 transition-all duration-300">
                                <div className="bg-background/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner ring-1 ring-white/10">
                                    {f.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-4 text-foreground/90">{f.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="py-24 relative overflow-hidden border-b border-white/5">
                <div className="absolute left-0 top-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Loved by professionals</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">See how Swap Cut is changing the workflow for top creators and e-commerce teams.</p>
                    </div>

                    <div className="relative flex overflow-hidden group mask-horizontal">
                        {/* 
                            Duplicated container for infinite scroll effect 
                            We use two identical blocks that slide left seamlessly
                        */}
                        {[1, 2].map((groupIndex) => (
                            <div key={groupIndex} className="flex gap-8 shrink-0 pl-8 animate-infinite-scroll items-center">
                                {[
                                    {
                                        name: "Sarah Jenkins",
                                        role: "E-Commerce Director",
                                        quote: "We process thousands of product photos for our Shopify store every week. The batch processing feature alone has saved us over 40 hours of manual clipping path work a month. Absolute game changer.",
                                        avatar: "https://i.pravatar.cc/150?u=sarah"
                                    },
                                    {
                                        name: "Marcus Thorne",
                                        role: "Senior Art Director",
                                        quote: "I was skeptical about AI cutouts handling frizzy hair or transparent materials like glass, but SwapCut nails it 99% of the time. The 4K export quality is exactly what we need for print campaigns.",
                                        avatar: "https://i.pravatar.cc/150?u=marcus"
                                    },
                                    {
                                        name: "Elena Rodriguez",
                                        role: "Automotive Photographer",
                                        quote: "Removing backgrounds from cars with reflections used to be my nightmare. Now I just drop them in, and 3 seconds later I have a perfect transparent PNG. The precision is unbelievable.",
                                        avatar: "https://i.pravatar.cc/150?u=elena"
                                    },
                                    {
                                        name: "David Kim",
                                        role: "Real Estate Agent",
                                        quote: "Cutting out houses for composite listings used to take me a full day in Photoshop. This tool gets the rooflines and trees perfectly every single time. Paid for itself on day one.",
                                        avatar: "https://i.pravatar.cc/150?u=david"
                                    },
                                    {
                                        name: "Sophie Laurent",
                                        role: "Social Media Manager",
                                        quote: "We run a marketing agency with tight turnarounds. SwapCut is so fast we integrated it directly into our meme-generation pipeline. It handles everything we throw at it flawlessly.",
                                        avatar: "https://i.pravatar.cc/150?u=sophie"
                                    }
                                ].map((t, i) => (
                                    <div key={`${groupIndex}-${i}`} className="w-[400px] p-8 rounded-[2rem] border border-white/5 glass flex flex-col hover:border-primary/30 transition-all duration-300">
                                        <div className="flex items-center gap-1 mb-6">
                                            {[...Array(5)].map((_, starIndex) => (
                                                <Star key={starIndex} className="w-5 h-5 fill-primary text-primary" />
                                            ))}
                                        </div>
                                        <p className="text-lg text-foreground/90 leading-relaxed mb-8 flex-grow">"{t.quote}"</p>
                                        <div className="flex items-center gap-4 mt-auto">
                                            <div className="relative group/avatar">
                                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-sm scale-110 opacity-0 group-hover/avatar:opacity-100 transition-opacity" />
                                                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-white/10 relative z-10" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-foreground">{t.name}</h4>
                                                <p className="text-sm text-muted-foreground">{t.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 relative w-full overflow-hidden">
                <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Simple, transparent pricing</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Start for free, upgrade when you need professional power.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
                        {/* Free Tier */}
                        <div className="p-10 rounded-[2.5rem] border border-white/10 glass hover:bg-white/5 transition-colors flex flex-col h-full">
                            <h3 className="text-2xl font-bold mb-2">Free</h3>
                            <p className="text-muted-foreground mb-6 h-12">Perfect for side projects and testing the waters.</p>
                            <div className="text-5xl font-bold mb-8 flex items-baseline gap-2">₹0<span className="text-xl text-muted-foreground font-normal">/month</span></div>
                            <ul className="space-y-4 mb-10 flex-grow">
                                {['5 images per day', 'Standard processing speed', 'Watermarked results', 'Basic community support'].map((feat, i) => (
                                    <li key={i} className="flex items-center text-muted-foreground">
                                        <CheckCircle2 className="w-5 h-5 mr-4 text-muted-foreground/50 shrink-0" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-auto">
                                <Button variant="outline" className="w-full rounded-full h-14 bg-transparent border-white/20 hover:bg-white/10 text-lg">Get Started Free</Button>
                            </div>
                        </div>

                        {/* Pro Tier */}
                        <div className="p-10 rounded-[2.5rem] border border-primary/50 relative shadow-2xl shadow-primary/20 bg-gradient-to-b from-primary/10 to-transparent flex flex-col h-full transform md:-translate-y-4">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap shadow-lg shadow-primary/30">
                                Most Popular for Pros
                            </div>
                            <h3 className="text-2xl font-bold mb-2 text-primary">Pro</h3>
                            <p className="text-muted-foreground mb-6 h-12">For designers, marketers, and fast-moving teams.</p>
                            <div className="text-5xl font-bold mb-8 flex items-baseline gap-2">₹499<span className="text-xl text-muted-foreground font-normal">/month</span></div>
                            <ul className="space-y-4 mb-10 flex-grow">
                                {['Unlimited image processing', 'Studio quality (4K) resolution', 'No watermarks ever', 'Priority API and chat support', 'Batch processing of up to 500 images'].map((feat, i) => (
                                    <li key={i} className="flex items-center font-medium text-foreground/90">
                                        <CheckCircle2 className="w-5 h-5 mr-4 text-primary shrink-0" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-auto">
                                <Button className="w-full rounded-full h-14 text-lg hover:shadow-[0_0_25px_rgba(255,87,34,0.4)] transition-shadow">Upgrade to Pro</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 relative overflow-hidden border-t border-white/5">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
                <div className="absolute inset-0 pattern-grid opacity-20" />
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready to work faster?</h2>
                    <p className="text-muted-foreground mb-10 text-xl max-w-2xl mx-auto leading-relaxed">Join thousands of creators who are saving hundreds of hours using Swap Cut's perfect cutouts.</p>
                    <Link to="/upload">
                        <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-[0_0_30px_rgba(255,87,34,0.3)] hover:shadow-[0_0_40px_rgba(255,87,34,0.5)] transition-all">
                            Start Your Free Trial
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
