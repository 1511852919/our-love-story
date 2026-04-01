/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Camera, 
  Clock, 
  MessageCircle, 
  Settings as SettingsIcon, 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Video,
  ChevronRight,
  Calendar,
  User,
  X
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface Settings {
  name1: string;
  name2: string;
  anniversary: string;
}

interface Photo {
  id: string;
  type: 'image' | 'video';
  url: string;
  description: string;
  date: string;
}

interface TimelineItem {
  id: string;
  date: string;
  title: string;
  content: string;
  image?: string;
}

interface Message {
  id: string;
  sender: string;
  content: string;
  date: string;
}

// --- Components ---

const HeartRain = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-20),
        {
          id: Date.now(),
          left: Math.random() * 100,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 5 + 5
        }
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0] }}
          transition={{ duration: heart.duration, ease: 'linear' }}
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
            color: '#ffb7c5',
          }}
        >
          <Heart size={heart.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

const HomeSection = ({ settings, daysTogether }: { settings: Settings, daysTogether: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 px-4"
  >
    <div className="relative">
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-pink-400"
      >
        <Heart size={80} fill="currentColor" />
      </motion.div>
    </div>
    
    <div className="space-y-2">
      <h1 className="text-4xl md:text-5xl font-serif text-gray-800 tracking-wide">
        {settings.name1} <span className="text-pink-300">&</span> {settings.name2}
      </h1>
      <p className="text-gray-500 italic">我们的恋爱纪念站</p>
    </div>

    <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-sm border border-pink-100 space-y-4 max-w-sm w-full">
      <div className="text-sm text-pink-400 uppercase tracking-widest font-semibold">在一起已经</div>
      <div className="text-6xl font-serif text-gray-800">{daysTogether}</div>
      <div className="text-sm text-gray-400 uppercase tracking-widest font-semibold">DAYS</div>
      <div className="pt-4 border-t border-pink-50 text-xs text-gray-400">
        纪念日: {settings.anniversary}
      </div>
    </div>
  </motion.div>
);

const AlbumSection = ({ photos, setPhotos }: { photos: Photo[], setPhotos: React.Dispatch<React.SetStateAction<Photo[]>> }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newPhoto, setNewPhoto] = useState<Partial<Photo>>({ type: 'image', description: '', date: new Date().toISOString().split('T')[0] });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
        setNewPhoto(prev => ({ ...prev, url: reader.result as string, type: file.type.startsWith('video') ? 'video' : 'image' }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addPhoto = () => {
    if (newPhoto.url) {
      setPhotos(prev => [{ ...newPhoto as Photo, id: Date.now().toString() }, ...prev]);
      setIsAdding(false);
      setNewPhoto({ type: 'image', description: '', date: new Date().toISOString().split('T')[0] });
      setPreviewUrl(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-gray-800 flex items-center gap-2">
          <Camera className="text-pink-400" /> 回忆相册
        </h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-pink-400 text-white p-2 rounded-full shadow-md hover:bg-pink-500 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map(photo => (
          <motion.div 
            layout
            key={photo.id} 
            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 aspect-square"
          >
            {photo.type === 'image' ? (
              <img src={photo.url} alt="" className="w-full h-full object-cover" />
            ) : (
              <video src={photo.url} className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white text-xs">
              <p className="font-medium truncate">{photo.description}</p>
              <p className="opacity-70">{photo.date}</p>
              <button 
                onClick={() => setPhotos(prev => prev.filter(p => p.id !== photo.id))}
                className="absolute top-2 right-2 text-white/70 hover:text-white"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 w-full max-w-md space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">添加回忆</h3>
                <button onClick={() => setIsAdding(false)}><X /></button>
              </div>
              
              <div className="aspect-video bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden relative">
                {previewUrl ? (
                  newPhoto.type === 'image' ? <img src={previewUrl} className="w-full h-full object-cover" /> : <video src={previewUrl} className="w-full h-full object-cover" />
                ) : (
                  <label className="cursor-pointer flex flex-col items-center text-gray-400">
                    <ImageIcon size={40} />
                    <span className="text-sm mt-2">点击上传图片或视频</span>
                    <input type="file" accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
                  </label>
                )}
              </div>

              <input 
                type="text" 
                placeholder="写下这一刻的心情..." 
                className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-pink-200"
                value={newPhoto.description}
                onChange={e => setNewPhoto(prev => ({ ...prev, description: e.target.value }))}
              />
              
              <input 
                type="date" 
                className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-pink-200"
                value={newPhoto.date}
                onChange={e => setNewPhoto(prev => ({ ...prev, date: e.target.value }))}
              />

              <button 
                onClick={addPhoto}
                className="w-full bg-pink-400 text-white py-3 rounded-xl font-semibold hover:bg-pink-500 transition-colors"
              >
                保存回忆
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TimelineSection = ({ timeline, setTimeline }: { timeline: TimelineItem[], setTimeline: React.Dispatch<React.SetStateAction<TimelineItem[]>> }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<Partial<TimelineItem>>({ title: '', content: '', date: new Date().toISOString().split('T')[0] });

  const addItem = () => {
    if (newItem.title && newItem.date) {
      setTimeline(prev => [...prev, { ...newItem as TimelineItem, id: Date.now().toString() }].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      setIsAdding(false);
      setNewItem({ title: '', content: '', date: new Date().toISOString().split('T')[0] });
    }
  };

  const handleTimelineFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItem(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-gray-800 flex items-center gap-2">
          <Clock className="text-purple-400" /> 恋爱时光轴
        </h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-purple-400 text-white p-2 rounded-full shadow-md hover:bg-purple-500 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      <div className="relative border-l-2 border-purple-100 ml-4 space-y-12 pb-8">
        {timeline.map((item, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            key={item.id} 
            className="relative pl-8"
          >
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-400 border-4 border-white shadow-sm" />
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-purple-50 space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-purple-300 uppercase tracking-widest">{item.date}</span>
                <button onClick={() => setTimeline(prev => prev.filter(t => t.id !== item.id))} className="text-gray-300 hover:text-purple-400 ml-2"><Trash2 size={14} /></button>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
              {item.image && (
                <img src={item.image} alt="" className="w-full h-48 object-cover rounded-2xl" />
              )}
              <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
            </div>
          </motion.div>
        ))}
        {timeline.length === 0 && (
          <div className="text-center text-gray-400 py-12 italic">还没有记录时光轴呢...</div>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 w-full max-w-md space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">添加时光记录</h3>
                <button onClick={() => setIsAdding(false)}><X /></button>
              </div>
              
              <div className="aspect-video bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden relative">
                {newItem.image ? (
                  <img src={newItem.image} className="w-full h-full object-cover" />
                ) : (
                  <label className="cursor-pointer flex flex-col items-center text-gray-400">
                    <ImageIcon size={40} />
                    <span className="text-sm mt-2">添加配图 (可选)</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleTimelineFile} />
                  </label>
                )}
                {newItem.image && (
                  <button 
                    onClick={() => setNewItem(prev => ({ ...prev, image: undefined }))}
                    className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <input 
                type="text" 
                placeholder="事件标题 (例如: 第一次约会)" 
                className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-purple-200"
                value={newItem.title}
                onChange={e => setNewItem(prev => ({ ...prev, title: e.target.value }))}
              />

              <textarea 
                placeholder="记录下当时的细节和心情..." 
                rows={4}
                className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                value={newItem.content}
                onChange={e => setNewItem(prev => ({ ...prev, content: e.target.value }))}
              />
              
              <input 
                type="date" 
                className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-purple-200"
                value={newItem.date}
                onChange={e => setNewItem(prev => ({ ...prev, date: e.target.value }))}
              />

              <button 
                onClick={addItem}
                className="w-full bg-purple-400 text-white py-3 rounded-xl font-semibold hover:bg-purple-500 transition-colors"
              >
                保存记录
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MessagesSection = ({ messages, setMessages, settings }: { messages: Message[], setMessages: React.Dispatch<React.SetStateAction<Message[]>>, settings: Settings }) => {
  const [newMsg, setNewMsg] = useState({ sender: settings.name1, content: '' });

  const addMessage = () => {
    if (newMsg.content) {
      setMessages(prev => [{ ...newMsg, id: Date.now().toString(), date: new Date().toLocaleString() }, ...prev]);
      setNewMsg(prev => ({ ...prev, content: '' }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-8">
      <h2 className="text-2xl font-serif text-gray-800 flex items-center gap-2">
        <MessageCircle className="text-blue-400" /> 悄悄话
      </h2>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 space-y-4">
        <div className="flex gap-2">
          {[settings.name1, settings.name2].map(name => (
            <button 
              key={name}
              onClick={() => setNewMsg(prev => ({ ...prev, sender: name }))}
              className={cn(
                "px-4 py-2 rounded-full text-sm transition-all",
                newMsg.sender === name ? "bg-blue-400 text-white" : "bg-gray-100 text-gray-500"
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <textarea 
          placeholder="想对 TA 说点什么..." 
          rows={3}
          className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-200 resize-none"
          value={newMsg.content}
          onChange={e => setNewMsg(prev => ({ ...prev, content: e.target.value }))}
        />
        <button 
          onClick={addMessage}
          className="w-full bg-blue-400 text-white py-3 rounded-xl font-semibold hover:bg-blue-500 transition-colors"
        >
          发送悄悄话
        </button>
      </div>

      <div className="space-y-4">
        {messages.map(msg => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={cn(
              "p-4 rounded-2xl max-w-[85%] shadow-sm",
              msg.sender === settings.name1 ? "bg-blue-50 ml-auto rounded-tr-none" : "bg-white mr-auto rounded-tl-none border border-gray-100"
            )}
          >
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-blue-300">{msg.sender}</span>
              <button onClick={() => setMessages(prev => prev.filter(m => m.id !== msg.id))} className="text-gray-300 hover:text-blue-400 ml-2"><Trash2 size={12} /></button>
            </div>
            <p className="text-gray-700 text-sm">{msg.content}</p>
            <div className="text-[10px] text-gray-400 mt-2 text-right">{msg.date}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SettingsSection = ({ settings, setSettings }: { settings: Settings, setSettings: React.Dispatch<React.SetStateAction<Settings>> }) => (
  <div className="max-w-md mx-auto p-4 space-y-8">
    <h2 className="text-2xl font-serif text-gray-800 flex items-center gap-2">
      <SettingsIcon className="text-pink-400" /> 基础设置
    </h2>

    <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50 space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <User size={14} /> 你的昵称
        </label>
        <input 
          type="text" 
          className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-pink-200"
          value={settings.name1}
          onChange={e => setSettings(prev => ({ ...prev, name1: e.target.value }))}
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <User size={14} /> TA 的昵称
        </label>
        <input 
          type="text" 
          className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-pink-200"
          value={settings.name2}
          onChange={e => setSettings(prev => ({ ...prev, name2: e.target.value }))}
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <Calendar size={14} /> 恋爱纪念日
        </label>
        <input 
          type="date" 
          className="w-full p-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-pink-200"
          value={settings.anniversary}
          onChange={e => setSettings(prev => ({ ...prev, anniversary: e.target.value }))}
        />
      </div>

      <div className="pt-4 border-t border-gray-100">
        <p className="text-xs text-center text-gray-400">所有数据均保存在您的浏览器本地</p>
      </div>
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'album' | 'timeline' | 'messages' | 'settings'>('home');
  
  // --- State ---
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('love_settings');
    return saved ? JSON.parse(saved) : { name1: '小明', name2: '小红', anniversary: '2023-01-01' };
  });

  const [photos, setPhotos] = useState<Photo[]>(() => {
    const saved = localStorage.getItem('love_photos');
    return saved ? JSON.parse(saved) : [];
  });

  const [timeline, setTimeline] = useState<TimelineItem[]>(() => {
    const saved = localStorage.getItem('love_timeline');
    return saved ? JSON.parse(saved) : [];
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('love_messages');
    return saved ? JSON.parse(saved) : [];
  });

  // --- Persistence ---
  useEffect(() => localStorage.setItem('love_settings', JSON.stringify(settings)), [settings]);
  useEffect(() => localStorage.setItem('love_photos', JSON.stringify(photos)), [photos]);
  useEffect(() => localStorage.setItem('love_timeline', JSON.stringify(timeline)), [timeline]);
  useEffect(() => localStorage.setItem('love_messages', JSON.stringify(messages)), [messages]);

  // --- Calculations ---
  const daysTogether = Math.floor((Date.now() - new Date(settings.anniversary).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen bg-[#fff9fa] font-sans text-gray-800 pb-24 selection:bg-pink-100 selection:text-pink-500">
      <HeartRain />
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/40 backdrop-blur-lg border-b border-pink-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-pink-400 font-serif text-xl font-bold italic">
          <Heart fill="currentColor" size={20} />
          Our Story
        </div>
        <div className="text-xs text-gray-400 font-medium bg-white/60 px-3 py-1 rounded-full border border-pink-50">
          Day {daysTogether}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && <HomeSection key="home" settings={settings} daysTogether={daysTogether} />}
          {activeTab === 'album' && <AlbumSection key="album" photos={photos} setPhotos={setPhotos} />}
          {activeTab === 'timeline' && <TimelineSection key="timeline" timeline={timeline} setTimeline={setTimeline} />}
          {activeTab === 'messages' && <MessagesSection key="messages" messages={messages} setMessages={setMessages} settings={settings} />}
          {activeTab === 'settings' && <SettingsSection key="settings" settings={settings} setSettings={setSettings} />}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-xl border border-pink-100 px-4 py-3 rounded-full shadow-lg flex items-center gap-6 md:gap-12">
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Heart size={20} />} label="首页" />
        <NavButton active={activeTab === 'album'} onClick={() => setActiveTab('album')} icon={<Camera size={20} />} label="相册" />
        <NavButton active={activeTab === 'timeline'} onClick={() => setActiveTab('timeline')} icon={<Clock size={20} />} label="时光" />
        <NavButton active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} icon={<MessageCircle size={20} />} label="留言" />
        <NavButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<SettingsIcon size={20} />} label="设置" />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all duration-300",
        active ? "text-pink-400 scale-110" : "text-gray-400 hover:text-pink-300"
      )}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-indicator"
          className="w-1 h-1 rounded-full bg-pink-400 mt-0.5"
        />
      )}
    </button>
  );
}
