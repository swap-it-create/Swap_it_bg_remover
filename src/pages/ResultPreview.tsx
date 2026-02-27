import { useState } from 'react';
import { Download, RefreshCw, Layers, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link, useLocation } from 'react-router-dom';

export default function ResultPreview() {
    const [activeTab, setActiveTab] = useState<'transparent' | 'color'>('transparent');
    const [selectedColor, setSelectedColor] = useState<string>('#FFFFFF');
    const [viewMode, setViewMode] = useState<'result' | 'original'>('result');

    // Get uploaded image safely from navigation state
    const location = useLocation();
    const imageUrl = location.state?.imageUrl;

    // Dummy colors
    const presetColors = ['#FFFFFF', '#000000', '#F3F4F6', '#FCA5A5', '#FFFBEB', '#D1FAE5', '#DBEAFE'];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 animate-fade-in-up relative">
            <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
            <div className="flex flex-col lg:flex-row gap-12 items-start relative z-10">

                {/* Left Side: Image Canvas */}
                <div className="w-full lg:w-2/3">
                    <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group glass bg-card/20">
                        {/* Checkerboard Background for transparency */}
                        <div
                            className="absolute inset-0 pattern-grid opacity-20"
                            style={{
                                opacity: activeTab === 'transparent' && viewMode === 'result' ? 0.3 : 0,
                                transition: 'opacity 0.3s ease'
                            }}
                        />

                        {/* Solid color background */}
                        {activeTab === 'color' && (
                            <div className="absolute inset-0 transition-colors duration-300" style={{ backgroundColor: selectedColor }} />
                        )}

                        {/* Subject image */}
                        <div className="absolute inset-0 flex items-center justify-center p-8 z-10 pointer-events-none">
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt="Uploaded Subject"
                                    className={`max-w-md w-full h-full object-contain drop-shadow-2xl transition-all duration-500`}
                                    style={viewMode === 'result' && activeTab === 'transparent' ? { filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))' } : {}}
                                />
                            ) : (
                                <div className="max-w-xs md:max-w-sm w-full h-full bg-foreground/10 backdrop-blur-sm rounded-[3rem] animate-pulse-slow shadow-2xl skew-y-3 transform-gpu border border-white/20" />
                            )}
                        </div>

                        <div className="absolute top-6 left-6 bg-background/50 backdrop-blur-xl px-4 py-2 rounded-full text-xs font-semibold shadow-lg border border-white/10 flex items-center z-20">
                            {viewMode === 'result' ? (
                                <>
                                    <CheckCircle className="w-4 h-4 mr-2 text-emerald-500" />
                                    <span className="text-foreground/90">Background Removed</span>
                                </>
                            ) : (
                                <span className="text-foreground/90">Original Upload</span>
                            )}
                        </div>

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-background/50 backdrop-blur-xl rounded-full shadow-2xl border border-white/10 p-1 flex z-20">
                            <button
                                onClick={() => setViewMode('result')}
                                className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${viewMode === 'result' ? 'bg-primary text-black shadow-lg shadow-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                Result
                            </button>
                            <button
                                onClick={() => setViewMode('original')}
                                className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${viewMode === 'original' ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                Original
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Side: Options & Actions */}
                <div className="w-full lg:w-1/3 flex flex-col gap-8">
                    <div>
                        <h1 className="text-4xl font-serif font-black mb-3 tracking-tight text-foreground/90">Image Ready!</h1>
                        <p className="text-muted-foreground text-lg">Select your background and download in high resolution.</p>
                    </div>

                    <div className="glass border border-white/10 rounded-3xl p-8 space-y-8 shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex space-x-2 border-b border-white/10 pb-6 mb-6">
                                <button
                                    onClick={() => setActiveTab('transparent')}
                                    className={`flex-1 flex items-center justify-center py-3 text-sm font-medium transition-all rounded-xl ${activeTab === 'transparent' ? 'bg-white/10 text-foreground shadow-inner border border-white/5' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}
                                >
                                    <Layers className="w-4 h-4 mr-2" />
                                    Transparent
                                </button>
                                <button
                                    onClick={() => setActiveTab('color')}
                                    className={`flex-1 flex items-center justify-center py-3 text-sm font-medium transition-all rounded-xl ${activeTab === 'color' ? 'bg-white/10 text-foreground shadow-inner border border-white/5' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}
                                >
                                    <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center mr-2 overflow-hidden shadow-sm">
                                        <div className="w-full h-full bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500" />
                                    </div>
                                    Color
                                </button>
                            </div>

                            {activeTab === 'color' && (
                                <div className="animate-fade-in-up">
                                    <p className="text-sm font-medium mb-4 text-foreground/80">Choose Background Color</p>
                                    <div className="flex flex-wrap gap-3">
                                        {presetColors.map((color) => (
                                            <button
                                                key={color}
                                                onClick={() => setSelectedColor(color)}
                                                className={`w-12 h-12 rounded-full border-2 transition-all hover:scale-110 shadow-sm ${selectedColor === color ? 'border-primary scale-110 shadow-md shadow-primary/20' : 'border-white/10'}`}
                                                style={{ backgroundColor: color }}
                                                aria-label={`Select color ${color}`}
                                            />
                                        ))}
                                        <label className="w-12 h-12 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-white/5 transition-all">
                                            <input
                                                type="color"
                                                value={selectedColor}
                                                onChange={(e) => setSelectedColor(e.target.value)}
                                                className="opacity-0 absolute w-0 h-0"
                                            />
                                            <span className="text-2xl leading-none font-light mb-1 text-muted-foreground">+</span>
                                        </label>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4 pt-4 relative z-10 border-t border-white/10">
                            <Button size="lg" className="w-full h-14 text-lg text-black shadow-[0_0_20px_rgba(255,87,34,0.3)] hover:shadow-[0_0_30px_rgba(255,87,34,0.5)] transition-shadow">
                                <Download className="w-5 h-5 mr-2" />
                                Download as PNG
                            </Button>
                            <Button variant="outline" size="lg" className="w-full h-14 bg-transparent border-white/20 hover:bg-white/10 text-lg">
                                <Download className="w-5 h-5 mr-2" />
                                Download as JPG
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <Link to="/upload" className="block">
                            <Button variant="ghost" className="w-full h-12 text-muted-foreground border border-white/10 glass hover:bg-white/10 transition-colors rounded-xl">
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Upload New
                            </Button>
                        </Link>
                        <div className="text-xs text-muted-foreground flex items-center justify-center text-center px-4 glass rounded-xl border border-white/5">
                            Images are automatically deleted after 60 mins
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
