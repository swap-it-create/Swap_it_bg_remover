import { CreditCard, Image as ImageIcon, Download, Star, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Dashboard() {
    const recentJobs = [
        { id: 1, date: '2 hours ago', original: 'product-01.jpg', status: 'completed', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' },
        { id: 2, date: 'Yesterday', original: 'hero-banner.webp', status: 'completed', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop' },
        { id: 3, date: 'Oct 24, 2026', original: 'profile-pic.png', status: 'completed', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop' },
        { id: 4, date: 'Oct 22, 2026', original: 'tshirt-mockup.png', status: 'completed', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in-up relative">
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-white/10 pb-6 gap-4 relative z-10">
                <div>
                    <h1 className="text-3xl font-serif font-black tracking-tight mb-2 text-foreground/90">My Workspace</h1>
                    <p className="text-muted-foreground text-lg">Manage your cutouts and subscription details.</p>
                </div>
                <div className="flex items-center space-x-3 bg-white/5 backdrop-blur-md px-5 py-2.5 rounded-xl text-sm font-medium border border-white/10 shadow-sm glass">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse ring-4 ring-emerald-500/20"></span>
                    <span className="text-foreground/90">Pro Active</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
                {/* Left Col: Account Info */}
                <div className="lg:col-span-1 space-y-6">

                    <div className="glass border border-white/10 rounded-3xl p-8 shadow-xl sticky top-24 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="font-semibold flex items-center text-foreground/90">
                                    <div className="bg-primary/20 p-2 rounded-lg mr-3 shadow-inner ring-1 ring-primary/30">
                                        <CreditCard className="w-5 h-5 text-primary" />
                                    </div>
                                    Credits Balance
                                </h2>
                            </div>

                            <div className="mb-8">
                                <div className="text-5xl font-black mb-2 font-serif tracking-tight text-foreground/90">42</div>
                                <p className="text-sm text-muted-foreground">Images remaining this month</p>
                            </div>

                            <div className="mb-10">
                                <div className="w-full bg-white/5 rounded-full h-3 mb-3 overflow-hidden border border-white/10 shadow-inner">
                                    <div className="bg-gradient-to-r from-primary/80 to-primary h-full rounded-full shadow-[0_0_10px_rgba(255,87,34,0.5)]" style={{ width: '65%' }}></div>
                                </div>
                                <p className="text-xs text-muted-foreground text-right relative font-medium">Renews automatically in 12 days</p>
                            </div>

                            <div className="border-t border-white/10 pt-8">
                                <h3 className="text-sm font-semibold mb-4 text-foreground/90">Current Plan: Pro</h3>
                                <ul className="text-sm text-muted-foreground space-y-3 mb-8">
                                    <li className="flex items-center"><Star className="w-4 h-4 mr-3 text-orange-400" /> High-res downloads</li>
                                    <li className="flex items-center"><Star className="w-4 h-4 mr-3 text-orange-400" /> Priority processing</li>
                                </ul>
                                <Button className="w-full h-12 rounded-xl shadow-[0_0_15px_rgba(255,87,34,0.2)] hover:shadow-[0_0_25px_rgba(255,87,34,0.4)] transition-all">Manage Subscription</Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Col: Recent Jobs */}
                <div className="lg:col-span-3">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-black font-serif text-foreground/90">Recent Cutouts</h2>
                        <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent border-white/20 hover:bg-white/10 glass rounded-lg h-10 px-4">View All History</Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recentJobs.map((job) => (
                            <div key={job.id} className="group border border-white/10 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:border-primary/30 relative glass bg-card/10 hover:-translate-y-1">
                                <div className="absolute top-3 right-3 bg-background/60 backdrop-blur-xl px-3 py-1.5 rounded-full text-[10px] uppercase font-bold text-foreground/80 border border-white/10 flex items-center z-10 shadow-sm">
                                    <Clock className="w-3 h-3 mr-1.5 opacity-70" />
                                    {job.date}
                                </div>

                                <div className="aspect-square relative overflow-hidden flex items-center justify-center p-6 cursor-pointer">
                                    <div className="absolute inset-0 pattern-grid opacity-20" />
                                    {/* Mock subject image display */}
                                    <img src={job.image} alt={job.original} className="w-32 h-32 object-cover group-hover:scale-110 transition-transform duration-700 rounded-[2.5rem] shadow-xl rotate-6 group-hover:rotate-12 border border-white/10 z-10" />

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                                        <div className="bg-primary hover:bg-primary/90 rounded-full p-4 shadow-[0_0_30px_rgba(255,87,34,0.6)] transform translate-y-8 group-hover:translate-y-0 transition-all duration-300 scale-90 group-hover:scale-100">
                                            <Download className="w-6 h-6 text-primary-foreground" />
                                        </div>
                                    </div>
                                </div>

                                <div className="p-5 border-t border-white/5 bg-background/30 backdrop-blur-md relative z-10">
                                    <div className="flex items-center text-sm font-semibold mb-1.5 truncate text-foreground/90" title={job.original}>
                                        <ImageIcon className="w-4 h-4 mr-2.5 text-primary shrink-0 opacity-80" />
                                        <span className="truncate">{job.original}</span>
                                    </div>
                                    <div className="text-xs text-muted-foreground flex justify-between items-center ml-6">
                                        <span>1024 x 1024 px</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Empty State Mock */}
                        <div className="border border-white/10 border-dashed rounded-2xl flex flex-col items-center justify-center text-center p-8 text-muted-foreground min-h-[250px] hover:border-primary/50 transition-all duration-300 cursor-pointer aspect-square sm:aspect-auto glass bg-card/5 hover:bg-white/5 group hover:-translate-y-1">
                            <div className="bg-background/50 backdrop-blur-md w-14 h-14 rounded-full flex items-center justify-center shadow-lg border border-white/10 mb-5 text-primary group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/10">
                                <span className="text-2xl font-light">+</span>
                            </div>
                            <p className="font-semibold text-sm text-foreground/90 mb-1">Remove Background</p>
                            <p className="text-xs text-muted-foreground">Upload a new image</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
