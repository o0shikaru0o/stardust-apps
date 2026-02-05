import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { MessageSquare, Send, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';

// ============ SPLASH SCREEN ============
// Generate shooting star data
const generateShootingStars = (count) => {
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count;
    return {
      id: i,
      angle: angle * (180 / Math.PI), // Convert to degrees
      delay: Math.random() * 1.5,
      duration: 1.5 + Math.random() * 1,
      size: 2 + Math.random() * 2,
    };
  });
};

const SplashScreen = ({ onComplete }) => {
  const [showText, setShowText] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [stars] = useState(() => generateShootingStars(40));

  useEffect(() => {
    // Show text after stars converge
    const textTimer = setTimeout(() => setShowText(true), 2000);

    // Auto-complete after animation
    const completeTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 800);
    }, 4500);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const handleClick = () => {
    setFadeOut(true);
    setTimeout(onComplete, 800);
  };

  return (
    <div
      onClick={handleClick}
      className={`fixed inset-0 z-50 cursor-pointer overflow-hidden transition-opacity duration-700 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
      style={{ background: '#0a0b14' }}
    >
      <style>{`
        @keyframes shootingStar {
          0% {
            transform: translateX(0) translateY(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateX(calc(50vw - 50%)) translateY(calc(50vh - 50%));
            opacity: 0;
          }
        }
        @keyframes starTail {
          0% {
            width: 0px;
            opacity: 0;
          }
          20% {
            width: 80px;
            opacity: 0.8;
          }
          100% {
            width: 40px;
            opacity: 0;
          }
        }
        @keyframes centerGlow {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
          }
          50% {
            opacity: 0.3;
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.6;
          }
        }
        .shooting-star {
          position: absolute;
          border-radius: 50%;
          background: #B0CAFF;
          box-shadow: 0 0 10px 2px rgba(176, 202, 255, 0.6), 0 0 20px 4px rgba(176, 202, 255, 0.3);
        }
        .shooting-star::after {
          content: '';
          position: absolute;
          top: 50%;
          right: 100%;
          transform: translateY(-50%);
          height: 2px;
          background: linear-gradient(to left, rgba(176, 202, 255, 0.8), transparent);
          animation: starTail var(--duration) ease-out forwards;
          animation-delay: var(--delay);
        }
      `}</style>

      {/* Center glow */}
      <div
        className="absolute"
        style={{
          left: '50%',
          top: '50%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(176, 202, 255, 0.3) 0%, rgba(129, 140, 248, 0.1) 40%, transparent 70%)',
          borderRadius: '50%',
          animation: 'centerGlow 2.5s ease-out forwards',
          animationDelay: '1s',
        }}
      />

      {/* Shooting stars */}
      {stars.map((star) => {
        // Calculate starting position on edge based on angle
        const radians = star.angle * (Math.PI / 180);
        const distance = 60; // Start from 60vw/vh from center
        const startX = 50 + Math.cos(radians) * distance;
        const startY = 50 + Math.sin(radians) * distance;

        return (
          <div
            key={star.id}
            className="shooting-star"
            style={{
              left: `${startX}%`,
              top: `${startY}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--delay': `${star.delay}s`,
              '--duration': `${star.duration}s`,
              animation: `shootingStar ${star.duration}s ease-out forwards`,
              animationDelay: `${star.delay}s`,
              transform: `rotate(${star.angle + 180}deg)`,
            }}
          />
        );
      })}

      {/* Ambient particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={`particle-${i}`}
          className="absolute rounded-full bg-slate-400"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            opacity: 0.2 + Math.random() * 0.3,
          }}
        />
      ))}

      {/* Stardust text that fades in */}
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-1000 ${showText ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <div className="text-center">
          <h1
            className="text-6xl font-serif text-white tracking-wider"
            style={{
              textShadow: '0 0 40px rgba(176, 202, 255, 0.8), 0 0 80px rgba(176, 202, 255, 0.4), 0 0 120px rgba(129, 140, 248, 0.3)'
            }}
          >
            Stardust
          </h1>
          <p className={`mt-6 text-slate-400 text-sm transition-opacity duration-700 ${showText ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '500ms' }}>
            Click anywhere to continue
          </p>
        </div>
      </div>
    </div>
  );
};

// ============ CONTEXT ============
const StardustContext = createContext();
const useStardust = () => useContext(StardustContext);

// Sample data for constellations
const sampleConstellations = [
  {
    id: 'c1',
    theme: 'Time and Space',
    description: 'This group of stars are connected by a common topic on time and space',
    stars: [
      { id: 's1', x: 20, y: 45 },
      { id: 's2', x: 28, y: 38 },
      { id: 's3', x: 18, y: 52 },
    ],
    connections: [['s1', 's2'], ['s1', 's3']],
    topics: [
      {
        id: 't1',
        title: 'How does Louis Borge describe the library of babel?',
        messages: [
          { role: 'user', content: 'How does Louis Borge describe the library of babel?', timestamp: Date.now() - 172800000 },
          { role: 'assistant', content: 'Borges describes it as an infinite library containing every possible book...', timestamp: Date.now() - 172800000 + 60000 }
        ],
        type: 'chat',
        updatedAt: Date.now() - 172800000
      },
      {
        id: 't2',
        title: "What's the meaning of the melting clocks in Dali's paintings?",
        messages: [
          { role: 'user', content: "What's the meaning of the melting clocks in Dali's paintings?", timestamp: Date.now() - 86400000 },
          { role: 'assistant', content: 'The melting clocks represent the fluidity of time in dreams...', timestamp: Date.now() - 86400000 + 60000 }
        ],
        type: 'chat',
        updatedAt: Date.now() - 86400000
      },
      {
        id: 't3',
        title: 'Persistence of Memory',
        type: 'image',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/en/d/dd/The_Persistence_of_Memory.jpg'
      }
    ]
  },
  {
    id: 'c2',
    theme: 'Nature and Sound',
    description: 'This group of stars are connected by a common topic on nature and sound',
    stars: [
      { id: 's4', x: 48, y: 48 },
      { id: 's5', x: 52, y: 42 },
      { id: 's6', x: 58, y: 52 },
      { id: 's7', x: 45, y: 58 },
    ],
    connections: [['s4', 's5'], ['s5', 's6'], ['s4', 's7']],
    topics: [
      {
        id: 't4',
        title: 'If a tree falls and no one hears it...',
        messages: [
          { role: 'user', content: 'If a tree falls and no one hears it, does it make a sound?', timestamp: Date.now() - 3600000 },
          { role: 'assistant', content: 'This classic philosophical question explores the nature of perception...', timestamp: Date.now() - 3600000 + 60000 }
        ],
        type: 'chat',
        updatedAt: Date.now() - 3600000
      }
    ]
  },
  {
    id: 'c3',
    theme: 'Patterns in Chaos',
    description: 'This group of stars are connected by a common topic on patterns in chaos',
    stars: [
      { id: 's8', x: 78, y: 40 },
      { id: 's9', x: 85, y: 45 },
      { id: 's10', x: 82, y: 52 },
      { id: 's11', x: 90, y: 50 },
    ],
    connections: [['s8', 's9'], ['s9', 's10'], ['s9', 's11']],
    topics: []
  }
];

// Sample topics for welcome screen
const welcomeTopics = [
  { id: 'w1', title: 'If a tree falls and no one hears it...', x: 25, y: 55 },
  { id: 'w2', title: 'The sound of silence in nature', x: 48, y: 40 },
  { id: 'w3', title: 'Perception shapes reality', x: 65, y: 58 },
];

const StardustProvider = ({ children }) => {
  const [isNewUser, setIsNewUser] = useState(() => {
    return !localStorage.getItem('stardust-returning');
  });

  const [constellations, setConstellations] = useState(() => {
    const saved = localStorage.getItem('stardust-constellations-v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0) return parsed;
    }
    return sampleConstellations;
  });

  const [view, setView] = useState('welcome'); // welcome, constellations, constellationSelected, constellationExpanded, chat
  const [selectedConstellation, setSelectedConstellation] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeChat, setActiveChat] = useState(null);

  useEffect(() => {
    localStorage.setItem('stardust-constellations-v1', JSON.stringify(constellations));
  }, [constellations]);

  const markReturningUser = () => {
    localStorage.setItem('stardust-returning', 'true');
    setIsNewUser(false);
  };

  const selectConstellation = (id) => {
    setSelectedConstellation(id);
    setView('constellationSelected');
  };

  const expandConstellation = () => {
    setView('constellationExpanded');
  };

  const goToConstellations = () => {
    setSelectedConstellation(null);
    setView('constellations');
  };

  const removeTopic = (constellationId, topicId) => {
    setConstellations(prev => prev.map(c =>
      c.id === constellationId
        ? { ...c, topics: c.topics.filter(t => t.id !== topicId) }
        : c
    ));
  };

  const jumpToChat = (constellationId, topicId) => {
    setActiveChat({ constellationId, topicId });
    setView('chat');
  };

  const clearActiveChat = () => {
    setActiveChat(null);
  };

  const startNewChat = (message) => {
    const timestamp = Date.now();
    const newTopic = {
      id: timestamp.toString(),
      title: message.length > 50 ? message.slice(0, 50) + '...' : message,
      messages: [{ role: 'user', content: message, timestamp }],
      type: 'chat',
      updatedAt: timestamp
    };

    // Add to first constellation
    const targetConstellationId = constellations[0]?.id || 'c1';

    setConstellations(prev => {
      const updated = [...prev];
      if (updated.length > 0) {
        updated[0] = { ...updated[0], topics: [...updated[0].topics, newTopic] };
      }
      return updated;
    });

    setActiveChat({ constellationId: targetConstellationId, topicId: newTopic.id });
  };

  const startChatFromWelcome = (topicTitle) => {
    markReturningUser();
    const timestamp = Date.now();
    // Create a new topic in the first constellation or create new one
    const newTopic = {
      id: timestamp.toString(),
      title: topicTitle,
      messages: [{ role: 'user', content: topicTitle, timestamp }],
      type: 'chat',
      updatedAt: timestamp
    };

    setConstellations(prev => {
      const updated = [...prev];
      if (updated.length > 0) {
        updated[0] = { ...updated[0], topics: [...updated[0].topics, newTopic] };
      }
      return updated;
    });

    setActiveChat({ constellationId: constellations[0]?.id, topicId: newTopic.id });
    setView('chat');
  };

  const addMessageToChat = (message, role) => {
    if (!activeChat) return;
    const timestamp = Date.now();
    setConstellations(prev => prev.map(c =>
      c.id === activeChat.constellationId
        ? {
            ...c,
            topics: c.topics.map(t =>
              t.id === activeChat.topicId
                ? {
                    ...t,
                    messages: [...(t.messages || []), { role, content: message, timestamp }],
                    updatedAt: timestamp
                  }
                : t
            )
          }
        : c
    ));
  };

  const getActiveTopicData = () => {
    if (!activeChat) return null;
    const constellation = constellations.find(c => c.id === activeChat.constellationId);
    return constellation?.topics.find(t => t.id === activeChat.topicId);
  };

  return (
    <StardustContext.Provider value={{
      isNewUser, constellations, view, selectedConstellation, activeChat,
      setView, selectConstellation, expandConstellation, goToConstellations,
      removeTopic, jumpToChat, startChatFromWelcome, startNewChat, clearActiveChat,
      addMessageToChat, getActiveTopicData
    }}>
      {children}
    </StardustContext.Provider>
  );
};

// ============ MOCK AI ============
const mockResponses = [
  "That's a fascinating thread to pull on. What draws you to this idea?",
  "I see connections forming here. This reminds me of how patterns emerge from chaos.",
  "There's depth here worth exploring. What would you want to create from this?",
  "Interesting perspective. How might this connect to your other explorations?",
];

const getMockResponse = () => mockResponses[Math.floor(Math.random() * mockResponses.length)];

// ============ COMPONENTS ============

// 4-pointed sparkle star SVG - more detailed with extended rays
const SparkleIcon = ({ className = "", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    {/* Main 4-pointed star */}
    <path
      d="M12 0L13 10L12 12L11 10L12 0Z M12 24L11 14L12 12L13 14L12 24Z M0 12L10 11L12 12L10 13L0 12Z M24 12L14 13L12 12L14 11L24 12Z"
      fill="currentColor"
    />
    {/* Center glow */}
    <circle cx="12" cy="12" r="2" fill="currentColor" />
    {/* Extended diagonal rays */}
    <path
      d="M4 4L10 10L12 12L10 10L4 4Z M20 4L14 10L12 12L14 10L20 4Z M4 20L10 14L12 12L10 14L4 20Z M20 20L14 14L12 12L14 14L20 20Z"
      fill="currentColor"
      opacity="0.5"
    />
  </svg>
);

// Detailed sparkle for constellations with glow
const ConstellationStar = ({ x, y, size = 12, isHovered = false, onClick, onMouseEnter, onMouseLeave, style = {} }) => (
  <g
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    style={{ cursor: 'pointer', ...style }}
    className="transition-all duration-300"
  >
    {/* Glow effect */}
    <circle
      cx={x}
      cy={y}
      r={size * 1.5}
      fill="url(#starGlow)"
      opacity={isHovered ? 0.8 : 0.4}
      className="transition-opacity duration-300"
    />
    {/* Main star shape */}
    <g transform={`translate(${x - size/2}, ${y - size/2})`}>
      <svg width={size} height={size} viewBox="0 0 24 24">
        {/* Vertical ray */}
        <path d="M12 0L13 9L12 12L11 9Z" fill="#D0E0FF" />
        <path d="M12 24L11 15L12 12L13 15Z" fill="#D0E0FF" />
        {/* Horizontal ray */}
        <path d="M0 12L9 11L12 12L9 13Z" fill="#D0E0FF" />
        <path d="M24 12L15 13L12 12L15 11Z" fill="#D0E0FF" />
        {/* Center */}
        <circle cx="12" cy="12" r="2.5" fill="#B0CAFF" stroke="#D0E0FF" strokeWidth="1" />
        {/* Diagonal rays (shorter) */}
        <path d="M5 5L10 10L12 12L10 10Z" fill="#B0CAFF" opacity="0.6" />
        <path d="M19 5L14 10L12 12L14 10Z" fill="#B0CAFF" opacity="0.6" />
        <path d="M5 19L10 14L12 12L10 14Z" fill="#B0CAFF" opacity="0.6" />
        <path d="M19 19L14 14L12 12L14 14Z" fill="#B0CAFF" opacity="0.6" />
      </svg>
    </g>
  </g>
);

// Constellation icon for nav
const ConstellationIcon = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="12" cy="19" r="2" />
    <path d="M5 5L19 5M5 5L12 19M19 5L12 19" strokeDasharray="2 2" />
  </svg>
);

// Ambient background stars
const AmbientStars = () => {
  const stars = useRef(
    [...Array(80)].map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
    }))
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-slate-400"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
};

// Top Navigation
const TopNav = () => {
  const { view, setView, goToConstellations } = useStardust();

  const goToWelcome = () => {
    setView('welcome');
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 relative z-20">
      <button onClick={goToWelcome} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center">
          <SparkleIcon size={16} className="text-indigo-300" />
        </div>
        <span className="text-white font-medium text-lg">Stardust</span>
      </button>

      {/* Always show nav tabs */}
      <div className="flex items-center gap-1 bg-slate-800/50 rounded-full p-1">
        <button
          onClick={() => setView('chat')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${
            view === 'chat' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          <MessageSquare size={16} />
          Chat
        </button>
        <button
          onClick={goToConstellations}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${
            view.includes('constellation') ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-300'
          }`}
        >
          <ConstellationIcon size={16} />
          Constellation
        </button>
      </div>
    </nav>
  );
};

// Welcome Screen (for new users)
const WelcomeScreen = () => {
  const { startChatFromWelcome } = useStardust();
  const [input, setInput] = useState('');
  const [hoveredTopic, setHoveredTopic] = useState(null);

  const handleSubmit = () => {
    if (!input.trim()) return;
    startChatFromWelcome(input.trim());
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col relative">
      <div className="text-center pt-8 pb-4 relative z-10">
        <h1 className="text-3xl font-serif text-indigo-200 mb-3">
          <span className="text-indigo-400 mr-1">.</span>
          Start exploring
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
          Choose a topic to dive into or share what's on your mind.
          <br />
          I'll help you discover connections and turn your curiosity into tangible projects.
        </p>
      </div>

      <div className="flex-1 relative">
        <AmbientStars />

        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line
            x1="25%" y1="55%" x2="48%" y2="40%"
            stroke="rgba(129, 140, 248, 0.4)" strokeWidth="1" strokeDasharray="4 4"
          />
          <line
            x1="48%" y1="40%" x2="65%" y2="58%"
            stroke="rgba(129, 140, 248, 0.4)" strokeWidth="1" strokeDasharray="4 4"
          />
        </svg>

        {/* Topic nodes */}
        {welcomeTopics.map(topic => (
          <button
            key={topic.id}
            onClick={() => startChatFromWelcome(topic.title)}
            onMouseEnter={() => setHoveredTopic(topic.id)}
            onMouseLeave={() => setHoveredTopic(null)}
            className="absolute flex items-center gap-2 transition-all duration-200"
            style={{ left: `${topic.x}%`, top: `${topic.y}%`, transform: 'translate(-8px, -8px)' }}
          >
            <SparkleIcon
              size={16}
              className={`transition-all duration-200 ${
                hoveredTopic === topic.id ? 'text-indigo-300 scale-125' : 'text-indigo-400/70'
              }`}
            />
            <span className={`text-sm whitespace-nowrap transition-all duration-200 ${
              hoveredTopic === topic.id ? 'text-indigo-200' : 'text-indigo-300/70'
            }`}>
              {topic.title}
            </span>
          </button>
        ))}
      </div>

      <div className="px-6 pb-8 pt-4">
        <div className="max-w-2xl mx-auto relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Share your thoughts..."
            className="w-full bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 pl-5 pr-14 py-4 rounded-full focus:outline-none focus:border-indigo-500/50"
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-500/80 hover:bg-indigo-500 disabled:opacity-40 rounded-full flex items-center justify-center transition-colors"
          >
            <Send size={18} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Screen 1: Constellations Overview
const ConstellationsOverview = () => {
  const { constellations, selectConstellation } = useStardust();
  const [hoveredConstellation, setHoveredConstellation] = useState(null);

  // Animation configs for each constellation
  const animationConfigs = [
    { duration: 12, delay: 0 },
    { duration: 15, delay: 3 },
    { duration: 18, delay: 6 },
  ];

  return (
    <div className="flex-1 flex flex-col relative">
      <style>{`
        @keyframes float-orbit {
          0% { transform: translate(0px, 0px); }
          25% { transform: translate(8px, -6px); }
          50% { transform: translate(0px, -10px); }
          75% { transform: translate(-8px, -6px); }
          100% { transform: translate(0px, 0px); }
        }
        .constellation-group {
          animation: float-orbit var(--duration) ease-in-out infinite;
          animation-delay: var(--delay);
        }
        .constellation-group.paused {
          animation-play-state: paused;
        }
      `}</style>

      <div className="text-center pt-8 pb-4 relative z-10">
        <h1 className="text-3xl font-serif text-indigo-200 mb-3">Your Constellations</h1>
        <p className="text-slate-400 text-sm">Click on one to start your project</p>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <AmbientStars />

        {/* Render each constellation as a group */}
        {constellations.map((constellation, index) => {
          const config = animationConfigs[index % animationConfigs.length];
          const isHovered = hoveredConstellation === constellation.id;

          // Calculate bounding box center for the glow
          const centerX = constellation.stars.reduce((sum, s) => sum + s.x, 0) / constellation.stars.length;
          const centerY = constellation.stars.reduce((sum, s) => sum + s.y, 0) / constellation.stars.length;

          return (
            <div
              key={constellation.id}
              className={`constellation-group absolute inset-0 pointer-events-none ${isHovered ? 'paused' : ''}`}
              style={{
                '--duration': `${config.duration}s`,
                '--delay': `-${config.delay}s`,
              }}
            >
              {/* Pink/purple glow behind constellation */}
              <div
                className="absolute rounded-full transition-all duration-500"
                style={{
                  left: `${centerX}%`,
                  top: `${centerY}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '280px',
                  height: '280px',
                  background: 'rgba(255, 211, 235, 0.06)',
                  filter: 'blur(50px)',
                  opacity: isHovered ? 1 : 0.6,
                }}
              />

              {/* SVG for lines */}
              <svg className="absolute inset-0 w-full h-full">
                {/* Gradient definitions */}
                <defs>
                  <radialGradient id={`starGlow-${constellation.id}`}>
                    <stop offset="0%" stopColor="#B0CAFF" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#B0CAFF" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Connection lines - dashed */}
                {constellation.connections.map(([from, to], i) => {
                  const fromStar = constellation.stars.find(s => s.id === from);
                  const toStar = constellation.stars.find(s => s.id === to);
                  if (!fromStar || !toStar) return null;

                  return (
                    <line
                      key={`line-${i}`}
                      x1={`${fromStar.x}%`}
                      y1={`${fromStar.y}%`}
                      x2={`${toStar.x}%`}
                      y2={`${toStar.y}%`}
                      stroke="#B0CAFF"
                      strokeWidth={isHovered ? "1.5" : "1"}
                      strokeDasharray="4 4"
                      strokeOpacity={isHovered ? 0.8 : 0.5}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Star nodes - pointer events enabled */}
              {constellation.stars.map(star => (
                <button
                  key={star.id}
                  onClick={() => selectConstellation(constellation.id)}
                  onMouseEnter={() => setHoveredConstellation(constellation.id)}
                  onMouseLeave={() => setHoveredConstellation(null)}
                  className={`absolute pointer-events-auto transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}
                  style={{
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    transform: 'translate(-50%, -50%)',
                    padding: '8px', // Larger hit area
                  }}
                >
                  {/* Star glow */}
                  <div
                    className="absolute rounded-full transition-opacity duration-300"
                    style={{
                      width: '32px',
                      height: '32px',
                      left: '-2px',
                      top: '-2px',
                      background: 'radial-gradient(circle, rgba(176, 202, 255, 0.4) 0%, transparent 70%)',
                      opacity: isHovered ? 1 : 0.6,
                    }}
                  />
                  {/* Star shape */}
                  <svg width="12" height="12" viewBox="0 0 24 24" className="relative">
                    {/* Main 4-pointed star */}
                    <path d="M12 0L13 9L12 11L11 9Z" fill="#D0E0FF" />
                    <path d="M12 24L11 15L12 13L13 15Z" fill="#D0E0FF" />
                    <path d="M0 12L9 11L11 12L9 13Z" fill="#D0E0FF" />
                    <path d="M24 12L15 13L13 12L15 11Z" fill="#D0E0FF" />
                    {/* Center dot */}
                    <circle cx="12" cy="12" r="2" fill="#B0CAFF" />
                    {/* Short diagonal rays */}
                    <path d="M6 6L10 10" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                    <path d="M18 6L14 10" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                    <path d="M6 18L10 14" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                    <path d="M18 18L14 14" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                  </svg>
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Screen 2: Constellation Selected
const ConstellationSelected = () => {
  const { constellations, selectedConstellation, expandConstellation, setView } = useStardust();
  const selected = constellations.find(c => c.id === selectedConstellation);

  if (!selected) return null;

  // Click anywhere to deselect
  const handleBackgroundClick = () => {
    setView('constellations');
  };

  return (
    <div className="flex-1 flex flex-col relative">
      <div className="text-center pt-8 pb-4 relative z-10">
        <h1 className="text-3xl font-serif text-indigo-200 mb-3">Your Constellations</h1>
        <p className="text-slate-400 text-sm">Click on one to start your project</p>
      </div>

      {/* Clickable background to deselect */}
      <div className="flex-1 relative" onClick={handleBackgroundClick}>
        <AmbientStars />

        {/* Render each constellation */}
        {constellations.map(constellation => {
          const isSelected = constellation.id === selectedConstellation;
          const centerX = constellation.stars.reduce((sum, s) => sum + s.x, 0) / constellation.stars.length;
          const centerY = constellation.stars.reduce((sum, s) => sum + s.y, 0) / constellation.stars.length;
          const scale = isSelected ? 1.15 : 1;

          return (
            <div
              key={constellation.id}
              className={`absolute inset-0 transition-all duration-500 ${isSelected ? 'z-10' : 'opacity-25'}`}
            >
              {/* Pink/purple glow behind constellation */}
              <div
                className="absolute rounded-full transition-all duration-500"
                style={{
                  left: `${centerX}%`,
                  top: `${centerY}%`,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  width: '280px',
                  height: '280px',
                  background: 'rgba(255, 211, 235, 0.06)',
                  filter: 'blur(50px)',
                  opacity: isSelected ? 1 : 0.3,
                }}
              />

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {constellation.connections.map(([from, to], i) => {
                  const fromStar = constellation.stars.find(s => s.id === from);
                  const toStar = constellation.stars.find(s => s.id === to);
                  if (!fromStar || !toStar) return null;

                  const x1 = centerX + (fromStar.x - centerX) * scale;
                  const y1 = centerY + (fromStar.y - centerY) * scale;
                  const x2 = centerX + (toStar.x - centerX) * scale;
                  const y2 = centerY + (toStar.y - centerY) * scale;

                  return (
                    <line
                      key={`line-${i}`}
                      x1={`${x1}%`}
                      y1={`${y1}%`}
                      x2={`${x2}%`}
                      y2={`${y2}%`}
                      stroke="#B0CAFF"
                      strokeWidth={isSelected ? "1.5" : "1"}
                      strokeDasharray="4 4"
                      strokeOpacity={isSelected ? 0.8 : 0.3}
                      className="transition-all duration-500"
                    />
                  );
                })}
              </svg>

              {/* Stars */}
              {constellation.stars.map(star => {
                const scaledX = centerX + (star.x - centerX) * scale;
                const scaledY = centerY + (star.y - centerY) * scale;

                return (
                  <div
                    key={star.id}
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute transition-all duration-500`}
                    style={{
                      left: `${scaledX}%`,
                      top: `${scaledY}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {/* Star glow */}
                    <div
                      className="absolute rounded-full"
                      style={{
                        width: isSelected ? '28px' : '20px',
                        height: isSelected ? '28px' : '20px',
                        left: isSelected ? '-8px' : '-4px',
                        top: isSelected ? '-8px' : '-4px',
                        background: 'radial-gradient(circle, rgba(176, 202, 255, 0.4) 0%, transparent 70%)',
                      }}
                    />
                    {/* Star shape */}
                    <svg width={isSelected ? "14" : "12"} height={isSelected ? "14" : "12"} viewBox="0 0 24 24" className="relative">
                      <path d="M12 0L13 9L12 11L11 9Z" fill="#D0E0FF" />
                      <path d="M12 24L11 15L12 13L13 15Z" fill="#D0E0FF" />
                      <path d="M0 12L9 11L11 12L9 13Z" fill="#D0E0FF" />
                      <path d="M24 12L15 13L13 12L15 11Z" fill="#D0E0FF" />
                      <circle cx="12" cy="12" r="2" fill="#B0CAFF" />
                      <path d="M6 6L10 10" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                      <path d="M18 6L14 10" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                      <path d="M6 18L10 14" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                      <path d="M18 18L14 14" stroke="#B0CAFF" strokeWidth="1" opacity="0.5" />
                    </svg>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Bottom pill button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={(e) => { e.stopPropagation(); expandConstellation(); }}
          className="flex items-center gap-3 px-6 py-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 rounded-full text-sm text-slate-200 transition-colors"
        >
          {selected.description}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

// Screen 3: Constellation Expanded
const ConstellationExpanded = () => {
  const { constellations, selectedConstellation, goToConstellations, removeTopic, jumpToChat } = useStardust();
  const selected = constellations.find(c => c.id === selectedConstellation);

  if (!selected) return null;

  // Predefined floating positions for cards (scattered layout)
  const cardPositions = [
    { left: '5%', top: '25%', maxWidth: '320px' },
    { left: '55%', top: '15%', maxWidth: '280px' },
    { left: '20%', top: '55%', maxWidth: '360px' },
    { left: '60%', top: '60%', maxWidth: '300px' },
    { left: '8%', top: '75%', maxWidth: '320px' },
  ];

  // Star positions for the constellation on the right
  const starPositions = [
    { x: 75, y: 25 },
    { x: 82, y: 35 },
    { x: 78, y: 50 },
    { x: 85, y: 65 },
  ];

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Back button and title */}
      <div className="px-6 pt-4 relative z-10">
        <button
          onClick={goToConstellations}
          className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-4 transition-colors"
        >
          <ArrowLeft size={16} />
          Choose a new constellation
        </button>
        <h1 className="text-3xl font-serif text-indigo-200 text-center">{selected.theme}</h1>
      </div>

      <div className="flex-1 relative">
        <AmbientStars />

        {/* SVG for connection lines between cards and stars */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {/* Lines connecting stars */}
          {starPositions.slice(0, -1).map((star, i) => (
            <line
              key={`star-line-${i}`}
              x1={`${star.x}%`}
              y1={`${star.y}%`}
              x2={`${starPositions[i + 1].x}%`}
              y2={`${starPositions[i + 1].y}%`}
              stroke="#B0CAFF"
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeOpacity="0.5"
            />
          ))}

          {/* Lines from cards to nearby stars */}
          {selected.topics.slice(0, 5).map((topic, i) => {
            const cardPos = cardPositions[i % cardPositions.length];
            const nearestStar = starPositions[i % starPositions.length];
            const cardLeft = parseFloat(cardPos.left);
            const cardTop = parseFloat(cardPos.top);

            return (
              <line
                key={`card-line-${topic.id}`}
                x1={`${cardLeft + 15}%`}
                y1={`${cardTop + 5}%`}
                x2={`${nearestStar.x}%`}
                y2={`${nearestStar.y}%`}
                stroke="#B0CAFF"
                strokeWidth="1"
                strokeDasharray="4 4"
                strokeOpacity="0.3"
              />
            );
          })}
        </svg>

        {/* Sparkle stars on the right side */}
        {starPositions.map((star, i) => (
          <div
            key={`expanded-star-${i}`}
            className="absolute z-10"
            style={{ left: `${star.x}%`, top: `${star.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            {/* Star glow */}
            <div
              className="absolute rounded-full"
              style={{
                width: '24px',
                height: '24px',
                left: '-6px',
                top: '-6px',
                background: 'radial-gradient(circle, rgba(176, 202, 255, 0.4) 0%, transparent 70%)',
              }}
            />
            {/* Star shape */}
            <svg width="12" height="12" viewBox="0 0 24 24">
              <path d="M12 0L13 9L12 11L11 9Z" fill="#D0E0FF" />
              <path d="M12 24L11 15L12 13L13 15Z" fill="#D0E0FF" />
              <path d="M0 12L9 11L11 12L9 13Z" fill="#D0E0FF" />
              <path d="M24 12L15 13L13 12L15 11Z" fill="#D0E0FF" />
              <circle cx="12" cy="12" r="2" fill="#B0CAFF" />
            </svg>
          </div>
        ))}

        {/* Floating topic cards */}
        {selected.topics.map((topic, index) => {
          const pos = cardPositions[index % cardPositions.length];

          return (
            <div
              key={topic.id}
              className="absolute z-20 bg-slate-800/70 border border-slate-700/50 rounded-xl p-4 backdrop-blur-sm"
              style={{
                left: pos.left,
                top: pos.top,
                maxWidth: pos.maxWidth,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-slate-400 text-xs mb-1">
                    {topic.type === 'image' ? 'You saved this image' : 'Jump back into this'}
                  </p>
                  {topic.type === 'image' ? (
                    <img
                      src={topic.imageUrl}
                      alt={topic.title}
                      className="w-full rounded-lg mt-2"
                    />
                  ) : (
                    <button
                      onClick={() => jumpToChat(selected.id, topic.id)}
                      className="text-slate-200 text-sm text-left hover:text-indigo-300 transition-colors line-clamp-2"
                    >
                      {topic.title}
                    </button>
                  )}
                </div>
                <button
                  onClick={() => removeTopic(selected.id, topic.id)}
                  className="p-1.5 text-slate-500 hover:text-red-400 transition-colors flex-shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}

        {selected.topics.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-slate-500">
            <p>No topics in this constellation yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper to format relative time
const formatRelativeTime = (timestamp) => {
  if (!timestamp) return '';
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
};

const formatMessageTime = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  const now = new Date();
  const diffDays = Math.floor((now - date) / 86400000);

  const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

  if (diffDays === 0) return `Today ${timeStr}`;
  if (diffDays === 1) return `Yesterday ${timeStr}`;
  return `${diffDays} days ago ${timeStr}`;
};

// Chat View
const ChatView = () => {
  const { constellations, activeChat, getActiveTopicData, addMessageToChat, jumpToChat, startNewChat, clearActiveChat } = useStardust();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const topic = getActiveTopicData();

  // Get all chat topics from all constellations for the sidebar
  const allChats = constellations.flatMap(c =>
    c.topics
      .filter(t => t.type === 'chat')
      .map(t => ({ ...t, constellationId: c.id }))
  ).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [topic?.messages]);

  // Auto-respond for new chats
  useEffect(() => {
    if (topic && topic.messages?.length === 1 && topic.messages[0].role === 'user') {
      setIsTyping(true);
      const timer = setTimeout(() => {
        addMessageToChat(getMockResponse(), 'assistant');
        setIsTyping(false);
      }, 1000 + Math.random() * 1000);
      return () => clearTimeout(timer);
    }
  }, [topic?.id]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput('');

    // If no active chat, create a new one
    if (!activeChat) {
      startNewChat(userMessage);
      return;
    }

    addMessageToChat(userMessage, 'user');

    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1000 + Math.random() * 1500));
    addMessageToChat(getMockResponse(), 'assistant');
    setIsTyping(false);
  };

  const handleNewChat = () => {
    clearActiveChat();
  };

  return (
    <div className="flex-1 flex relative overflow-hidden">
      <AmbientStars />

      {/* Left Sidebar - Chat History */}
      <div className="w-64 flex-shrink-0 flex flex-col relative z-10 border-r border-slate-800/30">
        {/* New Chat Button */}
        <div className="p-4">
          <button
            onClick={handleNewChat}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-full text-sm text-slate-300 transition-colors"
          >
            <MessageSquare size={14} />
            New Chat
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {allChats.map((chat) => {
            const isActive = activeChat?.topicId === chat.id;
            return (
              <button
                key={chat.id}
                onClick={() => jumpToChat(chat.constellationId, chat.id)}
                className={`w-full text-left px-4 py-3 transition-colors ${
                  isActive
                    ? 'bg-slate-800/40 border-l-2 border-indigo-400'
                    : 'hover:bg-slate-800/20 border-l-2 border-transparent'
                }`}
              >
                <p className={`text-sm truncate ${isActive ? 'text-white' : 'text-slate-300'}`}>
                  {chat.title.length > 20 ? chat.title.slice(0, 20) + '...' : chat.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {formatRelativeTime(chat.updatedAt)}
                </p>
              </button>
            );
          })}

          {allChats.length === 0 && (
            <div className="px-4 py-8 text-center text-slate-500 text-sm">
              No chats yet
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {topic ? (
            <div className="max-w-3xl mx-auto space-y-4">
              {topic.messages?.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${msg.role === 'user' ? '' : ''}`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-indigo-500/30'
                  }`}>
                    {msg.role === 'user' ? (
                      <span className="text-xs font-medium">U</span>
                    ) : (
                      <SparkleIcon size={14} className="text-indigo-300" />
                    )}
                  </div>

                  {/* Message Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className={`text-sm font-medium ${
                        msg.role === 'user' ? 'text-slate-300' : 'text-indigo-300'
                      }`}>
                        {msg.role === 'user' ? 'You' : 'Stardust'}
                      </span>
                      <span className="text-xs text-slate-500">
                        {formatMessageTime(msg.timestamp)}
                      </span>
                    </div>
                    <div className={`rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-slate-800/60 text-slate-200'
                        : 'bg-slate-800/40 text-slate-200'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center flex-shrink-0">
                    <SparkleIcon size={14} className="text-indigo-300" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm font-medium text-indigo-300">Stardust</span>
                    </div>
                    <div className="bg-slate-800/40 rounded-2xl px-4 py-3 inline-block">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4">
                <SparkleIcon size={32} className="text-indigo-300" />
              </div>
              <h2 className="text-xl font-serif text-indigo-200 mb-2">Start a new conversation</h2>
              <p className="text-sm text-slate-500">Ask anything or share what's on your mind</p>
            </div>
          )}
        </div>

        {/* Input - Always visible */}
        <div className="px-6 pb-6 pt-2">
          <div className="max-w-3xl mx-auto relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Share your thoughts..."
              className="w-full bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-500 pl-5 pr-14 py-4 rounded-full focus:outline-none focus:border-indigo-500/50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-500/80 hover:bg-indigo-500 disabled:opacity-40 rounded-full flex items-center justify-center transition-colors"
            >
              <Send size={18} className="text-white -rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App
export default function Stardust() {
  const [showSplash, setShowSplash] = useState(true); // Always show splash on load

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <StardustProvider>
        <div
          className={`flex flex-col h-screen text-white overflow-hidden transition-opacity duration-500 ${showSplash ? 'opacity-0' : 'opacity-100'}`}
          style={{
            background: 'linear-gradient(180deg, #0a0b14 0%, #0f1019 60%, #1a1520 100%)'
          }}
        >
          <TopNav />
          <MainContent />
        </div>
      </StardustProvider>
    </>
  );
}

const MainContent = () => {
  const { view } = useStardust();

  switch (view) {
    case 'welcome':
      return <WelcomeScreen />;
    case 'constellations':
      return <ConstellationsOverview />;
    case 'constellationSelected':
      return <ConstellationSelected />;
    case 'constellationExpanded':
      return <ConstellationExpanded />;
    case 'chat':
      return <ChatView />;
    default:
      return <WelcomeScreen />;
  }
};
