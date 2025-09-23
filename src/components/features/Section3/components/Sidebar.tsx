'use client'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import ViewerCount from "@/components/ui/ViewerCount";
import Address from "@/components/ui/Address";
import Name from "@/components/ui/Name";
import LiveBadge from '@/components/ui/LiveBadge';
import OnlineStatus from "@/components/ui/OnlineStatus";

interface SidebarProps {
    user: {
        imageUrl: string;
        isLive: boolean;
        name: string;
        isOnline: boolean;
        address: string;
    };
    actionButtons: {
        text: string;
        onClick: () => void;
        image?: string;
        className?: string;
    }[];
    chatMessages: {
        author: string;
        authorColor: string;
        message: string;
    }[];
    nameClassName?: string;
    className?: string;
    chatSimulate?: boolean;
}

interface ChatMessageData {
    author: string;
    authorColor: string;
    message: string;
}

interface ChatProps {
    messages: ChatMessageData[];
    className?: string;
    simulate?: boolean;
}

interface ChatMessageProps {
    author: string;
    authorColor: string;
    message: string;
    className?: string;
}

interface UserProfileProps {
    user: {
        imageUrl: string;
        isLive: boolean;
        name: string;
        isOnline: boolean;
        address: string;
    };
    nameClassName?: string;
    className?: string;
}

interface AvatarProps {
    imageUrl: string;
    isLive: boolean;
    className?: string;
}

interface UserInfoProps {
    name: string;
    isOnline: boolean;
    address: string;
    nameClassName?: string;
    className?: string;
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

const Avatar: React.FC<AvatarProps> = ({ imageUrl, isLive, className }) => {
    return (
        <div className={`relative w-60 h-60 mx-auto rounded-full overflow-hidden ${className}`}>
            <Image
                src={imageUrl}
                alt="Avatar"
                width={96}
                height={96}
                className="rounded-full object-cover w-full h-full transition-transform duration-200 hover:scale-105"
            />
            {isLive && (
                <LiveBadge className="absolute bottom-0 right-1/2 translate-x-1/2 -translate-y-1/2" />
            )}
        </div>
    );
};

const UserInfo: React.FC<UserInfoProps> = ({ name, isOnline, address, nameClassName, className }) => {
    return (
        <div className={`text-center mt-2 ${className}`}>
            <Name name={name} className={nameClassName} />
            <OnlineStatus isOnline={isOnline} className="mb-4" />
            <Address
                address={address}
                format='short'
                className="bg-gradient-to-r from-green-200 to-green-400 rounded-sm py-2 transition-transform duration-200 hover:scale-105"
            />
        </div>
    );
};

const UserProfile: React.FC<UserProfileProps> = ({ user, nameClassName, className }) => {
    return (
        <div className={`mb-4 ${className}`}>
            <Avatar
                imageUrl={user.imageUrl}
                isLive={user.isLive}
                className="shadow-lg/30 shadow-green-300 mb-7"
            />
            <UserInfo
                name={user.name}
                isOnline={user.isOnline}
                address={user.address}
                nameClassName={nameClassName}
            />
        </div>
    );
};

const ChatMessage: React.FC<ChatMessageProps> = ({ author, authorColor, message, className }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        // Animation khi tin nhắn xuất hiện
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            className={`
                mb-2 p-2 rounded-md bg-gray-800/50 
                transition-all duration-300 ease-out
                transform origin-left
                ${isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-4 opacity-0 scale-95'}
                ${isHovered ? 'bg-gray-700/70 scale-105 shadow-lg shadow-green-300/20' : 'hover:bg-gray-700/50'}
                border-l-2 border-transparent hover:border-green-300/50
                ${className}
            `}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="flex items-start gap-2">
                <div
                    className="w-2 h-2 rounded-full mt-2 animate-pulse"
                    style={{ backgroundColor: authorColor }}
                />
                <div className="flex-1">
                    <strong
                        style={{ color: authorColor }}
                        className="text-sm font-bold hover:underline cursor-pointer"
                    >
                        {author}:
                    </strong>
                    <span className="text-sm text-gray-200 ml-1">{message}</span>
                </div>
            </div>
        </div>
    );
};

const TypingIndicator: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <div className={`mb-2 p-2 rounded-md bg-gray-800/30 ${className}`}>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-sm text-gray-400 italic">Someone is typing</span>
                <div className="flex gap-1 ml-2">
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
            </div>
        </div>
    );
};

const Chat: React.FC<ChatProps> = ({ messages, className, simulate = false }) => {
    const [chatMessages, setChatMessages] = useState(messages);
    const [isTyping, setIsTyping] = useState(false);
    const [newMessageCount, setNewMessageCount] = useState(0);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const authors = ["CryptoKing", "NFTQueen", "SatoshiN", "LamboDreamer", "DiamondHands", "Wassie", "Pepe", "GigaChad"];
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#FF33A1", "#A133FF", "#F1C40F", "#E67E22", "#9B59B6"];
    const possibleMessages = [
        "This is going to the moon! 🚀",
        "Just bought some more!",
        "WAGMI!",
        "Looks like a good entry point.",
        "HODL!",
        "Nice project!",
        "To the mooooon!",
        "LFG!",
        "I'm bullish on this.",
        "Diamond hands baby!",
        "Can't wait for the next announcement.",
        "🔥🔥🔥"
    ];

    useEffect(() => {
        if (simulate) {
            const interval = setInterval(() => {
                // Hiển thị typing indicator
                setIsTyping(true);

                // Ẩn typing indicator sau 1-3 giây
                setTimeout(() => {
                    setIsTyping(false);

                    // Thêm tin nhắn mới
                    const randomAuthor = authors[Math.floor(Math.random() * authors.length)];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    const randomMessage = possibleMessages[Math.floor(Math.random() * possibleMessages.length)];

                    const newMessage = {
                        author: randomAuthor,
                        authorColor: randomColor,
                        message: randomMessage,
                    };

                    setChatMessages(prevMessages => [...prevMessages, newMessage]);
                    setNewMessageCount(prev => prev + 1);

                    // Giả lập âm thanh notification
                    console.log('🔔 New chat message!');

                }, Math.random() * 2000 + 1000); // 1-3 giây typing

            }, Math.random() * 3000 + 3000); // every 3-6 seconds

            return () => clearInterval(interval);
        } else {
            setChatMessages(messages);
        }
    }, [simulate, messages]);

    useEffect(() => {
        const chat = chatContainerRef.current;
        if (chat) {
            // A threshold to decide if the user is "at the bottom"
            const isAtBottom = chat.scrollHeight - chat.scrollTop <= chat.clientHeight + 50; // 50px tolerance

            if (isAtBottom) {
                // Smooth scroll to bottom
                chat.scrollTo({
                    top: chat.scrollHeight,
                    behavior: 'smooth'
                });
            }
        }
    }, [chatMessages, isTyping]);

    // Reset new message count khi user scroll xuống bottom
    const handleScroll = () => {
        const chat = chatContainerRef.current;
        if (chat) {
            const isAtBottom = chat.scrollHeight - chat.scrollTop <= chat.clientHeight + 50;
            if (isAtBottom && newMessageCount > 0) {
                setNewMessageCount(0);
            }
        }
    };

    return (
        <div
            ref={chatContainerRef}
            data-scrollable
            className={`px-3 overflow-y-scroll scrollbar-thin scrollbar-thumb-green-300/30 scrollbar-track-transparent ${className}`}
            onScroll={handleScroll}
        >
            <div className="flex items-center justify-between my-2 border-b-1 border-white/30 py-2">
                <h3 className="text-md font-bold">Live Chat</h3>
                {newMessageCount > 0 && (
                    <div className="bg-green-400 text-black text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                        {newMessageCount} new
                    </div>
                )}
            </div>

            {chatMessages.map((msg, index) => (
                <ChatMessage
                    key={index}
                    author={msg.author}
                    authorColor={msg.authorColor}
                    message={msg.message}
                />
            ))}

            {isTyping && <TypingIndicator />}

            {/* Scroll to bottom button */}
            {newMessageCount > 0 && (
                <div className="sticky bottom-2 flex justify-center">
                    <button
                        onClick={() => {
                            const chat = chatContainerRef.current;
                            if (chat) {
                                chat.scrollTo({
                                    top: chat.scrollHeight,
                                    behavior: 'smooth'
                                });
                                setNewMessageCount(0);
                            }
                        }}
                        className="bg-green-400 text-black text-xs font-bold px-3 py-1 rounded-full hover:bg-green-300 transition-colors duration-200 shadow-lg"
                    >
                        ↓ {newMessageCount} new messages
                    </button>
                </div>
            )}
        </div>
    );
};

const Sidebar: React.FC<SidebarProps> = ({
    user,
    actionButtons,
    chatMessages,
    nameClassName,
    className,
    chatSimulate = false
}) => {
    return (
        <div className="flex flex-col h-full">
            <div className={`p-4 border-l-1 border-green-200/50 ${className}`}>
                <UserProfile user={user} nameClassName={nameClassName} className="" />
                <div className="flex flex-col gap-2 mb-4">
                    {actionButtons.map((button, index) => (
                        <Button
                            key={index}
                            text={button.text}
                            image={button.image}
                            onClick={button.onClick}
                            className={button.className}
                            hasShadow
                            hoverEffect
                        />
                    ))}
                </div>
            </div>
            <Chat
                messages={chatMessages}
                className="flex-grow border-t-1 border-l-1 border-green-200/50"
                simulate={chatSimulate}
            />
        </div>
    );
};

export default Sidebar;
