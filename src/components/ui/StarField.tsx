'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
    x: number;
    y: number;
    size: number;
    opacity: number;
    speed: number;
    twinkleSpeed: number;
    twinklePhase: number;
    isShooting?: boolean;
    trailLength?: number;
    angle?: number;
}

const StarField: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const starsRef = useRef<Star[]>([]);
    const animationRef = useRef<number | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Generate stars
        const generateStars = () => {
            const stars: Star[] = [];
            const numStars = Math.floor((canvas.width * canvas.height) / 3000); // Tăng mật độ cao hơn

            for (let i = 0; i < numStars; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 1.5 + 0.5, // Size between 0.5 and 2 (giảm kích thước)
                    opacity: Math.random() * 0.4 + 0.4, // Opacity between 0.4 and 0.8 (giảm độ sáng)
                    speed: Math.random() * 0.3 + 0.05, // Slower movement
                    twinkleSpeed: Math.random() * 0.02 + 0.01,
                    twinklePhase: Math.random() * Math.PI * 2,
                    isShooting: false,
                    trailLength: 0,
                    angle: 0,
                });
            }
            starsRef.current = stars;
        };

        generateStars();

        // Function to create shooting star
        const createShootingStar = () => {
            const side = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left
            let x, y, angle;

            switch (side) {
                case 0: // Top
                    x = Math.random() * canvas.width;
                    y = -50;
                    angle = Math.random() * Math.PI / 3 + Math.PI / 6; // 30-90 degrees
                    break;
                case 1: // Right
                    x = canvas.width + 50;
                    y = Math.random() * canvas.height;
                    angle = Math.random() * Math.PI / 3 + Math.PI / 2; // 90-150 degrees
                    break;
                case 2: // Bottom
                    x = Math.random() * canvas.width;
                    y = canvas.height + 50;
                    angle = Math.random() * Math.PI / 3 + Math.PI; // 180-240 degrees
                    break;
                default: // Left
                    x = -50;
                    y = Math.random() * canvas.height;
                    angle = Math.random() * Math.PI / 3 + 3 * Math.PI / 2; // 270-330 degrees
            }

            const shootingStar: Star = {
                x,
                y,
                size: Math.random() * 2 + 1, // Larger than normal stars
                opacity: 1,
                speed: Math.random() * 8 + 4, // Much faster
                twinkleSpeed: 0.1,
                twinklePhase: 0,
                isShooting: true,
                trailLength: 0,
                angle,
            };

            starsRef.current.push(shootingStar);
        };

        // Randomly create shooting stars
        const shootingStarInterval = setInterval(() => {
            if (Math.random() < 0.3) { // 30% chance every interval
                createShootingStar();
            }
        }, 3000); // Every 3 seconds

        // Animation loop
        const animate = () => {
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Process stars and remove shooting stars that are off screen
            starsRef.current = starsRef.current.filter((star, index) => {
                if (star.isShooting) {
                    // Draw shooting star with trail
                    const trailLength = star.trailLength || 0;
                    const trailOpacity = Math.max(0, 1 - trailLength / 100);

                    // Draw trail
                    if (trailLength > 0) {
                        ctx.strokeStyle = `rgba(255, 255, 255, ${trailOpacity * 0.3})`;
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(star.x - Math.cos(star.angle!) * trailLength,
                            star.y - Math.sin(star.angle!) * trailLength);
                        ctx.lineTo(star.x, star.y);
                        ctx.stroke();
                    }

                    // Draw shooting star
                    const gradient = ctx.createRadialGradient(
                        star.x, star.y, 0,
                        star.x, star.y, star.size * 3
                    );
                    gradient.addColorStop(0, `rgba(255, 255, 255, ${trailOpacity})`);
                    gradient.addColorStop(0.3, `rgba(200, 220, 255, ${trailOpacity * 0.8})`);
                    gradient.addColorStop(0.7, `rgba(150, 180, 255, ${trailOpacity * 0.4})`);
                    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                    ctx.fill();

                    // Update position
                    star.x += Math.cos(star.angle!) * star.speed;
                    star.y += Math.sin(star.angle!) * star.speed;
                    star.trailLength = (star.trailLength || 0) + star.speed;

                    // Remove if off screen
                    return star.x > -100 && star.x < canvas.width + 100 &&
                        star.y > -100 && star.y < canvas.height + 100;
                } else {
                    // Regular star
                    star.twinklePhase += star.twinkleSpeed;
                    const twinkleOpacity = star.opacity + Math.sin(star.twinklePhase) * 0.2; // Giảm biên độ nhấp nháy

                    // Draw star as a smaller glowing circle
                    const gradient = ctx.createRadialGradient(
                        star.x, star.y, 0,
                        star.x, star.y, star.size * 2 // Giảm vùng phát sáng
                    );
                    gradient.addColorStop(0, `rgba(255, 255, 255, ${Math.max(0, Math.min(1, twinkleOpacity))})`);
                    gradient.addColorStop(0.3, `rgba(255, 255, 255, ${Math.max(0, Math.min(1, twinkleOpacity * 0.6))})`);
                    gradient.addColorStop(0.7, `rgba(255, 255, 255, ${Math.max(0, Math.min(1, twinkleOpacity * 0.2))})`);
                    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2); // Giảm kích thước vùng vẽ
                    ctx.fill();

                    // Slow movement
                    star.y += star.speed;
                    if (star.y > canvas.height + star.size) {
                        star.y = -star.size;
                        star.x = Math.random() * canvas.width;
                    }
                    return true;
                }
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        // Cleanup
        return () => {
            window.removeEventListener('resize', resizeCanvas);
            clearInterval(shootingStarInterval);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[-1] bg-black"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -1,
                pointerEvents: 'none',
            }}
        />
    );
};

export default StarField;
