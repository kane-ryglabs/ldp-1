'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import ViewerCount from "@/components/ui/ViewerCount";
import VideoQualityIndicator from "@/components/ui/VideoQualityIndicator";
import Address from "@/components/ui/Address";
import Name from "@/components/ui/Name";
import LiveBadge from '@/components/ui/LiveBadge';

interface StreamDetailsProps {
    title: string;
    viewerCount: number;
    description: string;
    streamSources: {
        title: string;
        source: string;
        isActive: boolean;
    }[];
    actionButtons: {
        text: string;
        onClick: () => void;
        image?: string;
        className?: string;
    }[];
    resolution: string;
    lowLatency: boolean;
    address: string;
    className?: string;
}

interface StreamSource {
    title: string;
    source: string;
    isActive: boolean;
}

interface StreamSourceListProps {
    sources: StreamSource[];
    isLive?: boolean;
    className?: string;
    onSourceClick?: (index: number) => void;
}

interface StreamSourceItemProps {
    title: string;
    source: string;
    isActive: boolean;
    className?: string;
    onClick?: () => void;
}

interface ButtonProps {
    text: string;
    onClick: () => void;
    image?: string;
    className?: string;
    hasShadow?: boolean;
    hoverEffect?: boolean;
}

const Button: React.FC<ButtonProps> = ({ text, onClick, image, className, hasShadow, hoverEffect }) => {
    return (
        <button
            onClick={onClick}
            className={`${className} ${hasShadow ? 'shadow-lg' : ''} ${hoverEffect ? 'transition-transform duration-200 hover:scale-105' : ''}`}
        >
            {image && <Image src={image} alt={text} width={20} height={20} className="inline mr-2" />}
            {text}
        </button>
    );
};

const StreamSourceItem: React.FC<StreamSourceItemProps> = ({ title, source, isActive, className, onClick }) => {
    const [isClicked, setIsClicked] = useState(false);

    const handleClick = () => {
        if (onClick) {
            setIsClicked(true);
            onClick();
            // Reset animation after 300ms
            setTimeout(() => setIsClicked(false), 300);
        }
    };

    return (
        <div
            onClick={handleClick}
            className={`
                ${isActive ? 'bg-green-300' : 'bg-gray-800'} 
                p-3 rounded mb-2 flex justify-between items-center 
                border-1 border-green-200 shadow-xl/30 shadow-green-300 
                transition-all duration-200 hover:scale-105 
                ${onClick ? 'cursor-pointer' : ''}
                ${isClicked ? 'animate-pulse scale-95' : ''}
                relative overflow-hidden
                ${className}
            `}
        >
            {/* Ripple effect overlay */}
            {isClicked && (
                <div className="absolute inset-0 bg-white/20 animate-ping rounded"></div>
            )}

            <div className="relative z-10">
                <h6 className={`font-bold ${isActive ? 'text-black' : 'text-white'}`}>{title}</h6>
                <p className="text-sm text-gray-400">{source}</p>
            </div>
            {isActive && <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse relative z-10"></div>}
        </div>
    );
};

const StreamSourceList: React.FC<StreamSourceListProps> = ({ sources, isLive, className, onSourceClick }) => {
    return (
        <div className={``}>
            <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-sm font-bold">Stream Sources</h3>
                {isLive && <LiveBadge background='transparent' className="px-1 py-0.5 !text-xs" />}
            </div>
            {sources.map((source, index) => (
                <StreamSourceItem
                    key={index}
                    title={source.title}
                    source={source.source}
                    isActive={source.isActive}
                    onClick={() => onSourceClick?.(index)}
                />
            ))}
        </div>
    );
};

const StreamDetails: React.FC<StreamDetailsProps> = ({
    title,
    viewerCount,
    description,
    streamSources,
    actionButtons,
    resolution,
    lowLatency,
    address,
    className
}) => {
    const [sources, setSources] = useState(streamSources);
    const activeSource = sources.find(source => source.isActive);

    const handleSourceClick = (clickedIndex: number) => {
        setSources(prevSources =>
            prevSources.map((source, index) => ({
                ...source,
                isActive: index === clickedIndex
            }))
        );

        // Log để debug
        console.log(`Switched to stream: ${sources[clickedIndex].title}`);
    };

    return (
        <div className={`relative border-t-1 border-green-200/30 bg-gradient-to-r from-gray-900 via-green-300/30 to-gray-900 p-4 ${className}`}>
            <div className="flex flex-col lg:flex-row lg:items-center gap-2 mb-2">
                <Name name={title} gradient className="text-xl lg:text-2xl font-bold" />
                <Address
                    address={address}
                    className="bg-gradient-to-r from-green-200 to-green-400 rounded-sm py-2 px-5 transition-transform duration-200 hover:scale-105 text-sm lg:text-base"
                />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 lg:gap-4 mb-4">
                {activeSource && (
                    <div className="bg-green-300/30 border-1 border-green-200/30 px-2 py-1 rounded text-sm font-semibold text-green-300 w-fit">
                        {activeSource.title}
                    </div>
                )}
                <ViewerCount
                    count={viewerCount}
                    className="text-sm font-bold text-white border-1 border-green-200/30 px-2 py-1 bg-gray-800 rounded-md w-fit"
                    icon="red-circle"
                    textClassName="text-green-300 font-normal"
                    showText
                    simulate
                />
            </div>

            <p className="text-gray-300 mb-4 border-1 border-green-200/30 bg-gray-800/50 w-full lg:w-fit p-3 rounded-md max-w-2xl text-sm lg:text-base">
                {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-2 mb-4">
                {actionButtons.map((button, index) => (
                    <Button
                        key={index}
                        text={button.text}
                        onClick={button.onClick}
                        image={button.image}
                        className={`${button.className} w-full sm:w-auto`}
                        hoverEffect
                    />
                ))}
            </div>

            <div className="absolute top-4 right-2 lg:right-5 w-full sm:w-1/2 lg:w-1/5 border-1 border-green-200 p-3 bg-gray-800 rounded-lg shadow-xl/30 shadow-green-300">
                <StreamSourceList
                    sources={sources}
                    isLive={true}
                    className=""
                    onSourceClick={handleSourceClick}
                />
                <VideoQualityIndicator
                    resolution={resolution}
                    lowLatency={lowLatency}
                    className="mt-2 pt-3 text-green-300 font-bold border-t-1 border-white/30"
                />
            </div>
        </div>
    );
};

export default StreamDetails;
