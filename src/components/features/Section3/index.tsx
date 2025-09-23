'use client'
import React from 'react';
import VideoPlayer from './components/VideoPlayer';
import StreamDetails from './components/StreamDetails';
import Sidebar from './components/Sidebar';

// ===== TYPES =====
interface StreamSource {
  title: string;
  source: string;
  isActive: boolean;
}

interface ActionButton {
  text: string;
  onClick: () => void;
  image?: string;
  className?: string;
}

interface ChatMessage {
  author: string;
  authorColor: string;
  message: string;
}

interface User {
  imageUrl: string;
  isLive: boolean;
  name: string;
  isOnline: boolean;
  address: string;
}

// ===== MOCK DATA =====

const Section3 = () => {
  const mockUser: User = {
    imageUrl: "https://images.unsplash.com/photo-1676873261959-173b91552b0d?q=80&w=1315&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    isLive: true,
    name: "Dog Wif Livestream",
    isOnline: true,
    address: "6cKdb1jiZjiQX27zXfSh7SEfsGNvNU4hZMN6374Bpump",
  };

  const mockStreamSources: StreamSource[] = [
    { title: "Studying", source: "YOUTUBE", isActive: true },
    { title: "Chill & Sleep", source: "YOUTUBE", isActive: false },
    { title: "Foolery", source: "YOUTUBE", isActive: false },
  ];

  const mockChatMessages: ChatMessage[] = [
    { author: "StreamFan123", authorColor: "#9B59B6", message: "The quality is amazing!" },
    { author: "ReactDev", authorColor: "#2ECC71", message: "Pog!" },
    { author: "NightOwl", authorColor: "#3498DB", message: "Love the music choice." },
    { author: "ReactDev", authorColor: "#2ECC71", message: "This is my favorite stream." },
  ];

  const mockStreamDetails = {
    title: "Dog Wif Livestream",
    viewerCount: 2069,
    description: "Sometimes all it takes is a dog, a hat, and a camera.",
    resolution: "1080p",
    lowLatency: true,
  };

  const actionButtons: ActionButton[] = [
    {
      text: "Community",
      onClick: () => console.log("Community clicked"),
      image: "/img/x-white.png",
      className: "!bg-black hover:!bg-gray-400 text-white hover:!text-black font-bold py-2 px-4 !text-xs"
    },
    {
      text: "DEX Screener",
      onClick: () => console.log("DEX Screener clicked"),
      image: "/img/dex_b&w.png",
      className: "bg-slate-700 hover:bg-slate-500 !text-white font-bold py-2 px-4 !text-xs"
    },
    {
      text: "Buy on Pump.fun",
      onClick: () => console.log("Buy on Pump.fun clicked"),
      image: "/img/pump.png",
      className: "bg-green-300 hover:bg-green-700 !text-black hover:!text-white font-bold py-2 px-4 !text-xs"
    },
  ];

  const mockStreamerFeed = {
    feedUrl: "https://images.unsplash.com/photo-1676873261959-173b91552b0d?q=80&w=1315&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    isLive: true,
    viewerCount: 2069,
    streamerName: "Dog Wif Livestream",
  };

  const mockStreamId = "stream-12345";

  return (
    <div className="flex flex-col lg:flex-row bg-gray-900 text-white h-screen snap-start">
      {/* Left Column - Main Content */}
      <div className="w-full lg:w-4/5 flex flex-col">
        <VideoPlayer streamId={mockStreamId} streamerFeed={mockStreamerFeed} />
        <StreamDetails
          title={mockStreamDetails.title}
          viewerCount={mockStreamDetails.viewerCount}
          description={mockStreamDetails.description}
          streamSources={mockStreamSources}
          actionButtons={actionButtons}
          resolution={mockStreamDetails.resolution}
          lowLatency={mockStreamDetails.lowLatency}
          address={mockUser.address}
          className='h-[65vh]'
        />
      </div>

      {/* Right Column - Sidebar */}
      <div className="w-full lg:w-1/5 bg-gray-800 h-auto lg:h-screen">
        <Sidebar
          user={mockUser}
          chatMessages={mockChatMessages}
          actionButtons={actionButtons}
          nameClassName="!text-xl lg:!text-2xl"
          chatSimulate={true}
        />
      </div>
    </div>
  );
};

export default Section3;