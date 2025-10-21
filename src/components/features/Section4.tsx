'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import LogoBtn from '../ui/LogoBtn';
import BackBtn from '../ui/BackBtn';

interface Ball {
    x: number;
    y: number;
    dx: number;
    dy: number;
}

interface Paddle {
    x: number;
    y: number;
    width: number;
    height: number;
}

const Section4: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ballImageRef = useRef<HTMLImageElement | null>(null);
    const [gameState, setGameState] = useState<'menu' | 'playing' | 'gameOver'>('menu');
    const [playerScore, setPlayerScore] = useState(0);
    const [aiScore, setAiScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(15);
    const [ball, setBall] = useState<Ball>({ x: 400, y: 300, dx: 4, dy: 2 });
    const [ballSpeed, setBallSpeed] = useState(1);
    const [playerPaddle, setPlayerPaddle] = useState<Paddle>({ x: 50, y: 250, width: 20, height: 100 });
    const [aiPaddle, setAiPaddle] = useState<Paddle>({ x: 730, y: 250, width: 20, height: 100 });
    const [keys, setKeys] = useState<{ [key: string]: boolean }>({});
    const [ballImageSrc, setBallImageSrc] = useState<string>('');
    const animationRef = useRef<number | undefined>(undefined);

    const canvasWidth = 800;
    const canvasHeight = 600;
    const ballSize = 40; // Kích thước ảnh bóng

    // Danh sách ảnh bóng
    const ballImages = ['/MEME (31).png', '/MEME (32).png', '/MEME (33).png'];

    // Load ảnh bóng khi được chọn
    useEffect(() => {
        if (ballImageSrc) {
            const img = new window.Image();
            img.src = ballImageSrc;
            img.onload = () => {
                ballImageRef.current = img;
            };
        }
    }, [ballImageSrc]);

    // Xử lý phím
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Chỉ xử lý phím W và S
            if (e.key === 'w' || e.key === 'W' || e.key === 's' || e.key === 'S') {
                setKeys(prev => ({ ...prev, [e.key]: true }));
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            // Chỉ xử lý phím W và S
            if (e.key === 'w' || e.key === 'W' || e.key === 's' || e.key === 'S') {
                setKeys(prev => ({ ...prev, [e.key]: false }));
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    // Game loop
    useEffect(() => {
        if (gameState !== 'playing') return;

        const gameLoop = () => {
            setBall(prevBall => {
                let newBall = { ...prevBall };

                // Di chuyển bóng với tốc độ tăng dần
                newBall.x += newBall.dx * ballSpeed;
                newBall.y += newBall.dy * ballSpeed;

                // Va chạm với tường trên/dưới
                if (newBall.y <= 0 || newBall.y >= canvasHeight - 10) {
                    newBall.dy = -newBall.dy;
                }

                // Va chạm với paddle người chơi
                if (newBall.x <= playerPaddle.x + playerPaddle.width &&
                    newBall.x >= playerPaddle.x &&
                    newBall.y >= playerPaddle.y &&
                    newBall.y <= playerPaddle.y + playerPaddle.height) {
                    newBall.dx = Math.abs(newBall.dx);
                    // Thay đổi góc dựa trên vị trí va chạm
                    const hitPos = (newBall.y - playerPaddle.y) / playerPaddle.height;
                    newBall.dy = (hitPos - 0.5) * 8;

                    // Tăng điểm và tốc độ bóng
                    setPlayerScore(prev => prev + 1);
                    setBallSpeed(prev => Math.min(prev + 0.1, 2.5)); // Tăng tốc độ tối đa 2.5x
                }

                // Va chạm với paddle AI
                if (newBall.x + 10 >= aiPaddle.x &&
                    newBall.x <= aiPaddle.x + aiPaddle.width &&
                    newBall.y >= aiPaddle.y &&
                    newBall.y <= aiPaddle.y + aiPaddle.height) {
                    newBall.dx = -Math.abs(newBall.dx);
                    const hitPos = (newBall.y - aiPaddle.y) / aiPaddle.height;
                    newBall.dy = (hitPos - 0.5) * 8;
                }

                // Điểm cho AI - tự động chơi lại nếu còn thời gian
                if (newBall.x < 0) {
                    setAiScore(prev => prev + 1);
                    // Reset bóng về giữa màn hình
                    newBall = { x: 400, y: 300, dx: -4, dy: 2 };
                    // Reset tốc độ bóng
                    setBallSpeed(1);
                }

                // Điểm cho người chơi - tự động chơi lại nếu còn thời gian
                if (newBall.x > canvasWidth) {
                    setPlayerScore(prev => prev + 1);
                    // Reset bóng về giữa màn hình
                    newBall = { x: 400, y: 300, dx: 4, dy: 2 };
                    // Reset tốc độ bóng
                    setBallSpeed(1);
                }

                return newBall;
            });

            // Di chuyển paddle người chơi (chậm hơn)
            setPlayerPaddle(prevPaddle => {
                let newY = prevPaddle.y;
                if (keys['w'] || keys['W']) {
                    newY = Math.max(0, prevPaddle.y - 5);
                }
                if (keys['s'] || keys['S']) {
                    newY = Math.min(canvasHeight - prevPaddle.height, prevPaddle.y + 5);
                }
                return { ...prevPaddle, y: newY };
            });

            // AI paddle (chậm hơn)
            setAiPaddle(prevPaddle => {
                const paddleCenter = prevPaddle.y + prevPaddle.height / 2;
                const ballY = ball.y;
                const diff = ballY - paddleCenter;

                let newY = prevPaddle.y;
                if (Math.abs(diff) > 8) {
                    if (diff > 0) {
                        newY = Math.min(canvasHeight - prevPaddle.height, prevPaddle.y + 3);
                    } else {
                        newY = Math.max(0, prevPaddle.y - 3);
                    }
                }
                return { ...prevPaddle, y: newY };
            });

            animationRef.current = requestAnimationFrame(gameLoop);
        };

        animationRef.current = requestAnimationFrame(gameLoop);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [gameState, keys, ball.y, playerPaddle.height, aiPaddle.height]);

    // Đếm ngược thời gian
    useEffect(() => {
        if (gameState !== 'playing') return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setGameState('gameOver');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [gameState]);

    // Vẽ game
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Xóa canvas
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Vẽ đường giữa
        ctx.setLineDash([10, 10]);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(canvasWidth / 2, 0);
        ctx.lineTo(canvasWidth / 2, canvasHeight);
        ctx.stroke();
        ctx.setLineDash([]);

        // Vẽ bóng (bằng ảnh)
        if (ballImageRef.current) {
            ctx.drawImage(
                ballImageRef.current,
                ball.x - ballSize / 2,
                ball.y - ballSize / 2,
                ballSize,
                ballSize
            );
        } else {
            // Vẽ bóng mặc định nếu ảnh chưa load
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, 5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Vẽ paddle người chơi
        ctx.fillStyle = '#fff';
        ctx.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);

        // Vẽ paddle AI
        ctx.fillStyle = '#fff';
        ctx.fillRect(aiPaddle.x, aiPaddle.y, aiPaddle.width, aiPaddle.height);

        // Vẽ điểm số
        ctx.fillStyle = '#fff';
        ctx.font = '48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(playerScore.toString(), canvasWidth / 4, 80);
        ctx.fillText(aiScore.toString(), (canvasWidth * 3) / 4, 80);

        // Vẽ thời gian
        ctx.font = '24px Arial';
        ctx.fillText(`Time: ${timeLeft}s`, canvasWidth / 2, 50);
    }, [ball, playerPaddle, aiPaddle, playerScore, aiScore, timeLeft]);

    const startGame = () => {
        // Chọn ngẫu nhiên 1 trong 3 ảnh bóng
        const randomIndex = Math.floor(Math.random() * ballImages.length);
        setBallImageSrc(ballImages[randomIndex]);

        setGameState('playing');
        setPlayerScore(0);
        setAiScore(0);
        setTimeLeft(15);
        setBall({ x: 400, y: 300, dx: 4, dy: 2 });
        setBallSpeed(1);
        setPlayerPaddle({ x: 50, y: 250, width: 20, height: 100 });
        setAiPaddle({ x: 730, y: 250, width: 20, height: 100 });
    };

    const shareToX = () => {
        const text = `I just played Ping Pong and scored ${playerScore} points in 15 seconds! 🏓 #PingPong #Game`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen w-full relative snap-start bg-black overflow-hidden">
            {/* Tia sáng bay qua */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                        style={{
                            width: `${Math.random() * 200 + 100}px`,
                            top: `${Math.random() * 100}%`,
                            left: `-${Math.random() * 200 + 100}px`,
                            animation: `shootingStar ${Math.random() * 3 + 2}s linear infinite`,
                            animationDelay: `${Math.random() * 5}s`,
                            transform: `rotate(${Math.random() * 30 - 15}deg)`,
                        }}
                    />
                ))}
            </div>

            <Image src="/img/Megnet.png" alt="imgStick" width={150} height={300} className='absolute top-10 right-20 z-10' />
            <LogoBtn className='absolute top-10 left-20 z-10' />
            <BackBtn className='absolute top-30 left-20 z-10' />

            <div className="flex flex-col items-center space-y-6 relative z-10">
                <h1 className="text-white text-4xl font-bold mb-4">Ping Pong Game</h1>

                {gameState === 'menu' && (
                    <div className="text-center space-y-4">
                        <p className="text-white text-lg">Use W/S to move</p>
                        <p className="text-white text-sm">Each hit = 1 point, ball gets faster!</p>
                        <button
                            onClick={startGame}
                            className="bg-white text-black px-8 py-3 rounded-lg font-bold text-xl hover:bg-gray-200 transition-colors"
                        >
                            Start Game
                        </button>
                    </div>
                )}

                {gameState === 'playing' && (
                    <div className="text-center space-y-4">
                        <canvas
                            ref={canvasRef}
                            width={canvasWidth}
                            height={canvasHeight}
                            className="border-2 border-white"
                        />
                        <p className="text-white text-sm">W/S to move paddle</p>
                    </div>
                )}

                {gameState === 'gameOver' && (
                    <div className="text-center space-y-6">
                        <h2 className="text-white text-3xl font-bold">Game Over!</h2>
                        <div className="text-white text-xl space-y-2">
                            <p>Your Score: {playerScore}</p>
                            <p>AI Score: {aiScore}</p>
                            <p className="text-lg">Final Ball Speed: {ballSpeed.toFixed(1)}x</p>
                            <p className="text-2xl font-bold">
                                {playerScore > aiScore ? '🎉 You Win!' :
                                    playerScore < aiScore ? '😔 You Lose!' : '🤝 Tie!'}
                            </p>
                        </div>
                        <div className="space-x-4">
                            <button
                                onClick={startGame}
                                className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                            >
                                Play Again
                            </button>
                            <button
                                onClick={shareToX}
                                className="bg-blue-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-600 transition-colors"
                            >
                                Share X
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Section4;
