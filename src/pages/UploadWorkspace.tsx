import { useState, useCallback } from 'react';
import { UploadCloud, CheckCircle, Image as ImageIcon, Loader2, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type UploadState = 'IDLE' | 'DRAG_OVER' | 'UPLOADING' | 'PROCESSING' | 'SUCCESS' | 'ERROR';

export default function UploadWorkspace() {
    const [uploadState, setUploadState] = useState<UploadState>('IDLE');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (uploadState !== 'UPLOADING' && uploadState !== 'PROCESSING') {
            setUploadState('DRAG_OVER');
        }
    }, [uploadState]);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (uploadState === 'DRAG_OVER') {
            setUploadState('IDLE');
        }
    }, [uploadState]);

    const processFile = (file: File) => {
        if (!file.type.match('image.*')) {
            setErrorMessage('Please upload a valid image file (JPG, PNG, WEBP).');
            setUploadState('ERROR');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            setErrorMessage('Image size exceeds 10MB limit.');
            setUploadState('ERROR');
            return;
        }

        setUploadState('UPLOADING');

        const imageUrl = URL.createObjectURL(file);

        // Simulate upload and processing
        setTimeout(() => {
            setUploadState('PROCESSING');
            setTimeout(() => {
                setUploadState('SUCCESS');
                setTimeout(() => navigate('/result', { state: { imageUrl } }), 800);
            }, 2000);
        }, 1000);
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (uploadState === 'UPLOADING' || uploadState === 'PROCESSING') return;

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        } else {
            setUploadState('IDLE');
        }
    }, [uploadState]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 animate-fade-in-up relative">
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
            <div className="text-center mb-12 relative z-10">
                <h1 className="text-4xl lg:text-5xl font-serif font-black mb-4 tracking-tight">
                    Upload an image to start
                </h1>
                <p className="text-xl text-muted-foreground">
                    Drop your image below for instant AI background removal.
                </p>
            </div>

            <div className="max-w-2xl mx-auto relative z-10">
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`relative h-[400px] w-full rounded-3xl border-2 border-dashed flex flex-col items-center justify-center p-12 text-center transition-all duration-300 glass hover:bg-white/5 ${uploadState === 'DRAG_OVER'
                        ? 'border-primary bg-primary/10 scale-[1.02] shadow-[0_0_30px_rgba(255,87,34,0.2)]'
                        : uploadState === 'ERROR'
                            ? 'border-destructive bg-destructive/10'
                            : 'border-white/20'
                        }`}
                >
                    {uploadState === 'IDLE' || uploadState === 'DRAG_OVER' ? (
                        <>
                            <div className="h-20 w-20 bg-background/50 rounded-full flex items-center justify-center mb-6 shadow-inner ring-1 ring-white/10">
                                <UploadCloud className={`h-10 w-10 ${uploadState === 'DRAG_OVER' ? 'text-primary animate-bounce' : 'text-muted-foreground'}`} />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-foreground/90">Drag and drop your image</h3>
                            <p className="text-muted-foreground mb-8">JPG, PNG, or WEBP up to 10MB</p>

                            <label className="cursor-pointer group">
                                <span className="inline-flex items-center justify-center rounded-full text-base font-medium transition-all duration-300 h-11 px-8 py-2 bg-gradient-to-b from-[#fed86f] to-[#e89e24] border-[2px] border-[#d4881f] text-black hover:from-[#ffe285] hover:to-[#eca731] hover:shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),_0_6px_15px_rgba(228,157,40,0.4)] shadow-[inset_0_2px_4px_rgba(255,255,255,0.6),_0_4px_10px_rgba(0,0,0,0.15)] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] active:scale-[0.98] cursor-pointer">
                                    Browse Files
                                </span>
                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/jpeg, image/png, image/webp"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </>
                    ) : uploadState === 'UPLOADING' ? (
                        <div className="flex flex-col items-center">
                            <Loader2 className="w-16 h-16 text-primary animate-spin mb-6" />
                            <h3 className="text-xl font-bold text-foreground/90">Uploading your image...</h3>
                            <p className="text-muted-foreground mt-2">Almost there</p>
                        </div>
                    ) : uploadState === 'PROCESSING' ? (
                        <div className="flex flex-col items-center">
                            <div className="relative">
                                <Loader2 className="w-16 h-16 text-primary animate-spin mb-6 relative z-10" />
                                <div className="absolute inset-0 flex items-center justify-center mb-6">
                                    <span className="w-12 h-12 bg-primary rounded-full animate-ping opacity-20"></span>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground/90">Removing background...</h3>
                            <p className="text-primary mt-2 flex items-center">
                                <Zap className="w-4 h-4 mr-1 animate-pulse" />
                                AI is working its magic
                            </p>
                        </div>
                    ) : uploadState === 'SUCCESS' ? (
                        <div className="flex flex-col items-center text-emerald-500">
                            <CheckCircle className="w-20 h-20 mb-4 animate-scale-in" />
                            <h3 className="text-xl font-bold">Processing complete!</h3>
                            <p className="mt-2 text-emerald-500/80">Redirecting to results...</p>
                        </div>
                    ) : uploadState === 'ERROR' ? (
                        <div className="flex flex-col items-center">
                            <div className="h-20 w-20 bg-destructive/20 rounded-full flex items-center justify-center mb-6 ring-1 ring-destructive/50">
                                <ImageIcon className="h-10 w-10 text-destructive" />
                            </div>
                            <h3 className="text-xl font-bold text-destructive mb-2">Upload Failed</h3>
                            <p className="text-muted-foreground mb-6">{errorMessage}</p>
                            <button
                                onClick={() => setUploadState('IDLE')}
                                className="bg-transparent border border-white/20 hover:bg-white/10 text-foreground px-6 py-2 rounded-full font-medium transition-colors"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    );
}
