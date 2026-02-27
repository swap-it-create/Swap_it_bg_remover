import React, { useEffect, useRef, useState } from 'react';

interface ImageSequenceProps {
    frameCount: number;
    folderPath: string;
    fps?: number;
    className?: string;
}

export const ImageSequence: React.FC<ImageSequenceProps> = ({
    frameCount,
    folderPath,
    fps = 24,
    className = ""
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(0);

    // Preload images
    useEffect(() => {
        const preloadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Format number to be 3 digits, e.g., 001, 002, 010, 100
            const paddedIndex = i.toString().padStart(3, '0');
            img.src = `${folderPath}/ezgif-frame-${paddedIndex}.png`;
            img.onload = () => {
                loadedCount++;
                setLoaded(loadedCount);
            };
            preloadedImages.push(img);
        }
        setImages(preloadedImages);
    }, [frameCount, folderPath]);

    // Playback loop
    useEffect(() => {
        // Wait until at least 30% of images are loaded before starting playback to prevent stuttering
        if (images.length === 0 || loaded < frameCount * 0.3) return;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        let frame = 0;
        let animationFrameId: number;
        let lastTime = performance.now();
        const interval = 1000 / fps;

        const render = (time: number) => {
            if (time - lastTime >= interval) {
                const img = images[frame];
                if (img && img.complete) {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    // Draw image to cover canvas while maintaining aspect ratio
                    const hRatio = canvas.width / img.width;
                    const vRatio = canvas.height / img.height;
                    const ratio = Math.max(hRatio, vRatio);
                    const centerShift_x = (canvas.width - img.width * ratio) / 2;
                    const centerShift_y = (canvas.height - img.height * ratio) / 2;

                    ctx.drawImage(img, 0, 0, img.width, img.height,
                        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
                }

                frame = (frame + 1) % frameCount;
                lastTime = time;
            }
            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [images, loaded, frameCount, fps]);

    return (
        <div className={`relative overflow-hidden flex items-center justify-center bg-black w-full ${className}`}>
            {loaded < frameCount * 0.3 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10 text-primary animate-pulse font-medium">
                    Loading sequence... ({Math.round((loaded / frameCount) * 100)}%)
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-auto block"
                width={1920}
                height={1080}
            />
            {/* Gradient overlays to blend into the rest of the site */}
            <div className="absolute inset-0 bg-gradient-to-t from-background from-0% via-transparent via-20% to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-background from-0% via-transparent via-20% to-transparent pointer-events-none" />
        </div>
    );
}
