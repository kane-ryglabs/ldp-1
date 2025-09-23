'use client'
import React, { useState, useEffect, useRef, memo } from 'react';
import Image from 'next/image';
import ViewerCount from "@/components/ui/ViewerCount";
import LiveBadge from '@/components/ui/LiveBadge';
import Name from "@/components/ui/Name";

interface VideoPlayerProps {
    streamId: string;
    streamerFeed?: {
        feedUrl: string;
        isLive: boolean;
        viewerCount: number;
        streamerName: string;
    };
    className?: string;
}

interface StreamerCameraFeedProps {
    feedUrl: string;
    isLive: boolean;
    viewerCount: number;
    streamerName: string;
    className?: string;
}

const StreamerCameraFeed: React.FC<StreamerCameraFeedProps> = memo(({
    feedUrl,
    isLive,
    viewerCount,
    streamerName,
    className
}) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const dragOffset = useRef({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    // Initialize position based on parent's className 
    useEffect(() => {
        if (containerRef.current) {
            const parent = containerRef.current.parentElement;
            if (parent) {
                const parentRect = parent.getBoundingClientRect();
                const selfRect = containerRef.current.getBoundingClientRect();

                // Default to bottom-right 
                const initialX = parentRect.width - selfRect.width - 16;
                const initialY = parentRect.height - selfRect.height - 16;

                setPosition({ x: initialX, y: initialY });
            }
        }
    }, []);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            dragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;

        if (containerRef.current) {
            const parent = containerRef.current.parentElement;
            if (parent) {
                const parentRect = parent.getBoundingClientRect();
                const selfRect = containerRef.current.getBoundingClientRect();

                let newX = e.clientX - parentRect.left - dragOffset.current.x;
                let newY = e.clientY - parentRect.top - dragOffset.current.y;

                // Boundary checks
                newX = Math.max(0, Math.min(newX, parentRect.width - selfRect.width));
                newY = Math.max(0, Math.min(newY, parentRect.height - selfRect.height));

                setPosition({ x: newX, y: newY });
            }
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    useEffect(() => {
        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        } else {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);

    return (
        <div
            ref={containerRef}
            className={`absolute w-70 h-70 bg-black rounded-lg overflow-hidden cursor-grab border-2 border-green-300 shadow-lg/60 shadow-green-300 transition-transform duration-200 hover:scale-105 ${className}`}
            style={{ left: position.x, top: position.y, zIndex: 1000 }}
            onMouseDown={handleMouseDown}
        >
            <Image
                src={feedUrl}
                alt="Streamer Camera Feed"
                layout="fill"
                objectFit="cover"
                draggable="false"
            />
            {isLive && (
                <LiveBadge className="absolute top-2 left-2" />
            )}
            <ViewerCount
                count={viewerCount}
                shorthand
                className="absolute bottom-2 left-2 text-white text-[12px] font-bold bg-black/50 px-1 py-1 rounded-md"
                icon="red-eye"
            />
            <Name
                name={streamerName}
                className="absolute bottom-2 right-2 text-black text-[14px] bg-green-300 rounded-sm px-1 py-2"
            />
        </div>
    );
});

StreamerCameraFeed.displayName = 'StreamerCameraFeed';

const VideoPlayer: React.FC<VideoPlayerProps> = memo(({ streamId, streamerFeed, className }) => {
    return (
        <div className={`relative h-full bg-black flex items-center justify-center ${className}`}>
            {/* Placeholder for live screenshare */}
            <div className="text-center">
                <p className="text-white text-lg mb-2">Streamer Live Screenshare</p>
                <p className="text-gray-400 text-sm">Stream ID: {streamId}</p>
            </div>

            {streamerFeed && (
                <StreamerCameraFeed
                    feedUrl={streamerFeed.feedUrl}
                    isLive={streamerFeed.isLive}
                    viewerCount={streamerFeed.viewerCount}
                    streamerName={streamerFeed.streamerName}
                    className="absolute bottom-4 right-4"
                />
            )}
        </div>
    );
});

VideoPlayer.displayName = 'VideoPlayer';

export default VideoPlayer;
