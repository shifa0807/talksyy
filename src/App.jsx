import { useState, useEffect, useRef } from "react";
import {
  MessageCircle, Users, Phone, CircleDot, Settings, Search, Plus,
  Send, Paperclip, Smile, Video, PhoneCall, MoreVertical, Moon, Sun,
  Trash2, FileText, ArrowLeft, CheckCheck, X, UserPlus, Palette,
  Archive, Info, Camera, Mic, Image as ImageIcon
} from "lucide-react";

const emojis = [
  "😀","😃","😄","😁","😆","😅","😂","🤣",
  "😊","😇","🙂","🙃","😉","😍","🥰","😘",
  "😋","😎","🤩","🥳","😭","🥹","😢","😡",
  "🤗","🤔","🤭","😴","🤯","🥺","😜","😝",
  "👍","👎","👏","🙌","🙏","💪","🤝","🫶",
  "❤️","🧡","💛","💚","💙","💜","💕","💖",
  "💗","💓","💞","💘","🔥","✨","⭐","🌸",
  "🌈","🎉","🎂","☀️","🌙","🍕","🍫","☕"
];

const initialChats = [
  {
    id: 1,
    name: "Mom",
    avatar: "👩🏻",
    online: true,
    unread: 2,
    messages: [
      { id: 1, text: "Good morning! ❤️", sender: "them", time: "09:20 AM" },
      { id: 2, text: "Have you had breakfast?", sender: "them", time: "09:21 AM" },
      { id: 3, text: "Yes Mom! 😊", sender: "me", time: "09:25 AM" },
      { id: 4, text: "Don't forget your assignment!", sender: "them", time: "09:26 AM" }
    ]
  },
  {
    id: 2,
    name: "Dad",
    avatar: "👨🏻",
    online: true,
    unread: 0,
    messages: [
      { id: 1, text: "How is your project going?", sender: "them", time: "Yesterday" },
      { id: 2, text: "Almost done!", sender: "me", time: "Yesterday" }
    ]
  },
  {
    id: 3,
    name: "Shifa",
    avatar: "🌷",
    online: true,
    unread: 1,
    messages: [
      { id: 1, text: "Hey! Are you free today?", sender: "them", time: "10:10 AM" },
      { id: 2, text: "Yes, what's up?", sender: "me", time: "10:12 AM" }
    ]
  },
  {
    id: 4,
    name: "Priya Sharma",
    avatar: "👩🏻‍🦰",
    online: false,
    unread: 0,
    messages: [
      { id: 1, text: "That was so much fun yesterday!", sender: "them", time: "Yesterday" }
    ]
  },
  {
    id: 5,
    name: "Rahul Verma",
    avatar: "🧑🏻",
    online: false,
    unread: 0,
    messages: [
      { id: 1, text: "Can you share the notes?", sender: "them", time: "Monday" }
    ]
  }
];

const backgrounds = [
  "#efe9df",
  "#e5f2e9",
  "#e8f0f5",
  "#f4e9ed",
  "#f4f0df",
  "#e9e6f4"
];

const navItems = [
  { id: "chats", label: "Chats", icon: MessageCircle },
  { id: "status", label: "Status", icon: CircleDot },
  { id: "calls", label: "Calls", icon: Phone },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "settings", label: "Settings", icon: Settings }
];

function getTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

export default function App() {
  const [chats, setChats] = useState(() => {
    try {
      const saved = localStorage.getItem("talksy-chats");
      return saved ? JSON.parse(saved) : initialChats;
    } catch {
      return initialChats;
    }
  });

  const [activeId, setActiveId] = useState(1);
  const [page, setPage] = useState("chats");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showAttach, setShowAttach] = useState(false);
  const [showColors, setShowColors] = useState(false);
  const [chatBackground, setChatBackground] = useState("#efe9df");
  const [mobileChat, setMobileChat] = useState(false);
  const [statusText, setStatusText] = useState("Available for a chat ✨");

  const [calls, setCalls] = useState([
    { name: "Mom", avatar: "👩🏻", type: "Incoming", time: "Today, 09:20 AM" },
    { name: "Shifa", avatar: "🌷", type: "Outgoing", time: "Yesterday, 07:15 PM" }
  ]);

  const [profileName, setProfileName] = useState(
    () => localStorage.getItem("talksy-profile-name") || "Shifa Shaikh"
  );
  const [profileBio, setProfileBio] = useState(
    () => localStorage.getItem("talksy-profile-bio") || "Available for a chat ✨"
  );
  const [profilePhoto, setProfilePhoto] = useState(
    () => localStorage.getItem("talksy-profile-photo") || ""
  );

  const [editProfileName, setEditProfileName] = useState(profileName);
  const [editProfileBio, setEditProfileBio] = useState(profileBio);
  const [editProfilePhoto, setEditProfilePhoto] = useState(profilePhoto);

  const bottomRef = useRef(null);
  const fileRef = useRef(null);
  const profilePhotoRef = useRef(null);

  const activeChat = chats.find(chat => chat.id === activeId);

  useEffect(() => {
    localStorage.setItem("talksy-chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem("talksy-profile-name", profileName);
    localStorage.setItem("talksy-profile-bio", profileBio);
    localStorage.setItem("talksy-profile-photo", profilePhoto);
  }, [profileName, profileBio, profilePhoto]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages, isTyping]);

  useEffect(() => {
    if (activeId) {
      setChats(prev =>
        prev.map(chat =>
          chat.id === activeId ? { ...chat, unread: 0 } : chat
        )
      );
    }
  }, [activeId]);

  const updateChat = (id, updater) => {
    setChats(prev =>
      prev.map(chat => chat.id === id ? updater(chat) : chat)
    );
  };

  const saveProfile = () => {
    if (!editProfileName.trim()) {
      alert("Please enter your name.");
      return;
    }

    setProfileName(editProfileName.trim());
    setProfileBio(editProfileBio);
    setProfilePhoto(editProfilePhoto);

    alert("Profile updated successfully!");
  };

  const handleProfilePhoto = event => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => setEditProfilePhoto(reader.result);
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const sendMessage = () => {
    if (!message.trim() || !activeChat) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      sender: "me",
      time: getTime()
    };

    updateChat(activeId, chat => ({
      ...chat,
      messages: [...chat.messages, newMessage]
    }));

    setMessage("");
    setIsTyping(false);
    setShowEmoji(false);
  };

  const addContact = () => {
    const name = window.prompt("Enter contact name:");

    if (!name?.trim()) return;

    const newChat = {
      id: Date.now(),
      name: name.trim(),
      avatar: "🙂",
      online: false,
      unread: 0,
      messages: []
    };

    setChats(prev => [newChat, ...prev]);
    setActiveId(newChat.id);
    setPage("chats");
    setMobileChat(true);
  };

  const handleFile = event => {
    const file = event.target.files?.[0];

    if (!file || !activeChat) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Please choose a file smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const newMessage = {
        id: Date.now(),
        text: file.name,
        sender: "me",
        time: getTime(),
        fileData: reader.result,
        fileType: file.type
      };

      updateChat(activeId, chat => ({
        ...chat,
        messages: [...chat.messages, newMessage]
      }));
    };

    reader.readAsDataURL(file);
    event.target.value = "";
    setShowAttach(false);
  };

  const deleteMessage = (messageId, everyone = false) => {
    updateChat(activeId, chat => ({
      ...chat,
      messages: everyone
        ? chat.messages.map(msg =>
            msg.id === messageId
              ? {
                  ...msg,
                  text: "This message was deleted.",
                  fileData: null,
                  deleted: true
                }
              : msg
          )
        : chat.messages.filter(msg => msg.id !== messageId)
    }));

    setShowMenu(false);
  };

  const deleteChat = () => {
    if (!window.confirm("Delete this conversation?")) return;

    setChats(prev => prev.filter(chat => chat.id !== activeId));
    setActiveId(null);
    setShowInfo(false);
  };

  const clearChat = () => {
    if (!window.confirm("Clear all messages in this conversation?")) return;

    updateChat(activeId, chat => ({ ...chat, messages: [] }));
    setShowInfo(false);
    setShowMenu(false);
  };

  const startCall = (name, avatar, type = "Outgoing") => {
    setCalls(prev => [
      { name, avatar, type, time: `Today, ${getTime()}` },
      ...prev
    ]);

    alert(`${type} call with ${name} (Demo only)`);
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(search.toLowerCase()) ||
    chat.messages.some(msg =>
      msg.text?.toLowerCase().includes(search.toLowerCase())
    )
  );

  const totalUnread = chats.reduce(
    (sum, chat) => sum + chat.unread,
    0
  );

  const pageBackground = dark
    ? "bg-[#111b21] text-[#e9edef]"
    : "bg-[#f0f2f5] text-[#111b21]";

  const panelBackground = dark
    ? "bg-[#202c33]"
    : "bg-white";

  const mutedText = dark
    ? "text-[#aebac1]"
    : "text-[#667781]";

  const borderColor = dark
    ? "border-[#374045]"
    : "border-[#e9edef]";

  return (
    <div className={`min-h-screen ${pageBackground} transition-colors duration-300`}>
      <div className="min-h-screen flex flex-col">

        <header className="h-[76px] shrink-0 bg-[#075e54] text-white flex items-center justify-between px-4 md:px-8 shadow-md z-20">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#128c7e] flex items-center justify-center">
              <MessageCircle size={25} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-wide">
                TALKSY<span className="text-[#b9f2d0]">.</span>
              </h1>
              <p className="text-[10px] tracking-[3px] text-[#d1f4e0]">
                EVERY CONVERSATION MATTERS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className="p-2.5 rounded-xl hover:bg-white/10"
              title="Toggle theme"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={addContact}
              className="hidden sm:flex items-center gap-2 bg-[#128c7e] hover:bg-[#0b776b] px-4 py-2.5 rounded-xl text-sm font-semibold"
            >
              <Plus size={17} /> New chat
            </button>

            <div className="w-10 h-10 rounded-full bg-[#d9fdd3] flex items-center justify-center text-xl overflow-hidden">
              {profilePhoto ? (
                <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
              ) : "🌷"}
            </div>
          </div>
        </header>

        <main className="flex-1 flex min-h-0 max-w-[1600px] w-full mx-auto p-0 md:p-5 gap-4">

          <aside className={`${mobileChat ? "hidden md:flex" : "flex"} w-full md:w-[290px] shrink-0 flex-col ${panelBackground} md:rounded-2xl shadow-sm border-r md:border ${borderColor}`}>

            <div className="p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold">Chats</h2>
                <button
                  onClick={addContact}
                  className="p-2 rounded-full bg-[#d9fdd3] text-[#075e54] hover:bg-[#c5f3bd]"
                >
                  <Plus size={19} />
                </button>
              </div>

              <div className="space-y-1">
                {navItems.map(item => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setPage(item.id);
                        setMobileChat(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                        page === item.id
                          ? "bg-[#d9fdd3] text-[#075e54]"
                          : `${mutedText} hover:bg-[#f0f2f5] dark:hover:bg-[#374045]`
                      }`}
                    >
                      <Icon size={19} />
                      {item.label}

                      {item.id === "chats" && totalUnread > 0 && (
                        <span className="ml-auto bg-[#25d366] text-[#075e54] text-[10px] min-w-5 h-5 rounded-full flex items-center justify-center px-1 font-bold">
                          {totalUnread}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`border-t ${borderColor} mx-5`} />

            {page === "chats" && (
              <div className="p-4 flex-1 min-h-0 flex flex-col">
                <div className="flex justify-between items-center mb-3">
                  <h3 className={`text-xs font-bold tracking-widest ${mutedText} uppercase`}>
                    All messages
                  </h3>
                  <span className={`text-xs ${mutedText}`}>
                    {chats.length} chats
                  </span>
                </div>

                <div className="relative mb-4">
                  <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search conversations..."
                    className={`w-full ${dark ? "bg-[#111b21]" : "bg-[#f0f2f5]"} rounded-xl py-3 pl-9 pr-3 text-xs outline-none focus:ring-2 focus:ring-[#25d366]`}
                  />
                </div>

                <div className="flex-1 overflow-y-auto space-y-1">
                  {filteredChats.map(chat => {
                    const last = chat.messages[chat.messages.length - 1];

                    return (
                      <button
                        key={chat.id}
                        onClick={() => {
                          setActiveId(chat.id);
                          setMobileChat(true);
                          setPage("chats");
                        }}
                        className={`w-full text-left p-3 rounded-xl flex gap-3 items-center transition ${
                          activeId === chat.id
                            ? dark ? "bg-[#374045]" : "bg-[#e9edef]"
                            : "hover:bg-[#f0f2f5] dark:hover:bg-[#374045]"
                        }`}
                      >
                        <div className="relative shrink-0">
                          <div className="w-12 h-12 rounded-full bg-[#d9fdd3] flex items-center justify-center text-2xl">
                            {chat.avatar}
                          </div>

                          {chat.online && (
                            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25d366] border-2 border-white" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-2">
                            <span className="font-semibold text-sm truncate">
                              {chat.name}
                            </span>
                            <span className={`text-[9px] ${mutedText} shrink-0`}>
                              {last?.time || ""}
                            </span>
                          </div>

                          <div className="flex justify-between items-center gap-2 mt-1">
                            <span className={`text-xs ${mutedText} truncate`}>
                              {last?.text || "Start a conversation"}
                            </span>

                            {chat.unread > 0 && (
                              <span className="w-5 h-5 rounded-full bg-[#25d366] text-[#075e54] text-[10px] flex items-center justify-center shrink-0 font-bold">
                                {chat.unread}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}

                  {filteredChats.length === 0 && (
                    <p className={`text-center text-sm ${mutedText} py-8`}>
                      No conversations found.
                    </p>
                  )}
                </div>
              </div>
            )}

            {page !== "chats" && (
              <div className="p-5">
                <p className={`text-xs ${mutedText}`}>TALKSY workspace</p>
                <p className="text-sm mt-2 font-semibold">
                  Stay connected with everyone.
                </p>
              </div>
            )}

            <div className={`mt-auto p-4 border-t ${borderColor}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#d9fdd3] flex items-center justify-center text-xl overflow-hidden">
                  {profilePhoto ? (
                    <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : "🌷"}
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-sm truncate">{profileName}</p>
                  <p className={`text-[10px] ${mutedText} truncate`}>{profileBio}</p>
                </div>

                <button
                  onClick={() => {
                    setEditProfileName(profileName);
                    setEditProfileBio(profileBio);
                    setEditProfilePhoto(profilePhoto);
                    setPage("settings");
                    setMobileChat(false);
                  }}
                  className={`ml-auto ${mutedText} hover:text-[#128c7e]`}
                >
                  <Settings size={18} />
                </button>
              </div>
            </div>
          </aside>

          <section className={`${mobileChat ? "flex" : "hidden md:flex"} flex-1 min-w-0 ${panelBackground} md:rounded-2xl shadow-sm border ${borderColor} overflow-hidden relative`}>

            {page === "chats" && activeChat && (
              <div className="flex flex-1 min-w-0">

                <div className="flex-1 min-w-0 flex flex-col">

                  <div className={`h-[76px] shrink-0 px-4 md:px-6 flex items-center justify-between border-b ${borderColor}`}>
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        onClick={() => setMobileChat(false)}
                        className={`md:hidden ${mutedText}`}
                      >
                        <ArrowLeft size={21} />
                      </button>

                      <div className="w-11 h-11 rounded-full bg-[#d9fdd3] flex items-center justify-center text-2xl">
                        {activeChat.avatar}
                      </div>

                      <div className="min-w-0">
                        <h2 className="font-bold text-sm md:text-base truncate">
                          {activeChat.name}
                        </h2>
                        <p className="text-[11px] text-[#25a66a]">
                          {activeChat.online ? "online" : "last seen recently"}
                        </p>
                      </div>
                    </div>

                    <div className={`flex items-center gap-1 md:gap-3 ${mutedText}`}>
                      <button
                        onClick={() => startCall(activeChat.name, activeChat.avatar)}
                        className="p-2 hover:bg-[#d9fdd3] hover:text-[#075e54] rounded-xl"
                        title="Voice call"
                      >
                        <PhoneCall size={19} />
                      </button>

                      <button
                        onClick={() => startCall(activeChat.name, activeChat.avatar, "Video")}
                        className="p-2 hover:bg-[#d9fdd3] hover:text-[#075e54] rounded-xl"
                        title="Video call"
                      >
                        <Video size={19} />
                      </button>

                      <button
                        onClick={() => setShowInfo(!showInfo)}
                        className="p-2 hover:bg-[#d9fdd3] hover:text-[#075e54] rounded-xl"
                        title="Chat information"
                      >
                        <Info size={19} />
                      </button>

                      <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="p-2 hover:bg-[#d9fdd3] hover:text-[#075e54] rounded-xl"
                      >
                        <MoreVertical size={19} />
                      </button>
                    </div>
                  </div>

                  {showMenu && (
                    <div className={`absolute right-4 top-[65px] z-30 ${panelBackground} shadow-xl border ${borderColor} rounded-xl p-2 w-48`}>
                      <button
                        onClick={clearChat}
                        className="w-full text-left p-2 text-sm rounded-lg hover:bg-[#d9fdd3] hover:text-[#075e54]"
                      >
                        Clear conversation
                      </button>

                      <button
                        onClick={deleteChat}
                        className="w-full text-left p-2 text-sm text-red-500 rounded-lg hover:bg-red-50"
                      >
                        Delete conversation
                      </button>

                      <button
                        onClick={() => setShowMenu(false)}
                        className="w-full text-left p-2 text-sm rounded-lg hover:bg-[#d9fdd3]"
                      >
                        Close
                      </button>
                    </div>
                  )}

                  <div
                    className="flex-1 min-h-0 overflow-y-auto p-4 md:p-7 space-y-4"
                    style={{
                      backgroundColor: dark ? "#111b21" : chatBackground,
                      backgroundImage: dark
                        ? "radial-gradient(#26343b 0.7px, transparent 0.7px)"
                        : "radial-gradient(#d7d0c5 0.7px, transparent 0.7px)",
                      backgroundSize: "18px 18px"
                    }}
                  >
                    <div className="text-center">
                      <span className={`${panelBackground} ${mutedText} text-[10px] px-3 py-1.5 rounded-lg shadow-sm`}>
                        TODAY
                      </span>
                    </div>

                    {activeChat.messages.map(msg => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`group relative max-w-[85%] md:max-w-[70%] rounded-xl px-4 py-3 shadow-sm ${
                            msg.sender === "me"
                              ? "bg-[#d9fdd3] text-[#111b21] rounded-br-sm"
                              : `${dark ? "bg-[#202c33] text-[#e9edef]" : "bg-white text-[#111b21]"} rounded-bl-sm`
                          }`}
                        >
                          {msg.fileData && msg.fileType?.startsWith("image/") && (
                            <img
                              src={msg.fileData}
                              alt="Attachment"
                              className="max-w-full max-h-56 rounded-xl mb-2"
                            />
                          )}

                          {msg.fileData && !msg.fileType?.startsWith("image/") && (
                            <div className="flex items-center gap-2 mb-2 p-2 rounded-lg bg-black/5">
                              <FileText size={20} />
                              <span className="text-xs break-all">{msg.text}</span>
                            </div>
                          )}

                          {msg.deleted ? (
                            <p className="text-xs italic opacity-75">{msg.text}</p>
                          ) : (
                            <p className="text-sm whitespace-pre-wrap break-words">
                              {msg.fileData ? "" : msg.text}
                            </p>
                          )}

                          <div className={`flex items-center justify-end gap-1 mt-1 text-[9px] ${msg.sender === "me" ? "text-[#667781]" : mutedText}`}>
                            {msg.time}
                            {msg.sender === "me" && (
                              <CheckCheck size={13} className="text-[#53bdeb]" />
                            )}
                          </div>

                          {msg.sender === "me" && !msg.deleted && (
                            <div className="absolute -top-3 right-1 hidden group-hover:flex gap-1 bg-white shadow-md rounded-lg p-1 z-10">
                              <button
                                onClick={() => deleteMessage(msg.id, false)}
                                title="Delete for me"
                                className="p-1 text-[#667781] hover:text-red-500"
                              >
                                <Trash2 size={14} />
                              </button>

                              <button
                                onClick={() => deleteMessage(msg.id, true)}
                                title="Delete for everyone"
                                className="p-1 text-[#667781] hover:text-red-500"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex justify-end">
                        <div className="bg-[#d9fdd3] text-[#075e54] rounded-xl px-4 py-3 shadow-sm">
                          <p className="text-[10px] mb-2">You are typing...</p>
                          <div className="flex gap-1">
                            {[0, 1, 2].map(i => (
                              <span
                                key={i}
                                className="w-2 h-2 rounded-full bg-[#128c7e] animate-bounce"
                                style={{ animationDelay: `${i * 150}ms` }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={bottomRef} />
                  </div>

                  <div className={`p-3 md:p-4 border-t ${borderColor} ${panelBackground}`}>

                    {showEmoji && (
                      <div className={`mb-3 ${panelBackground} border ${borderColor} rounded-2xl p-4 shadow-xl`}>
                        <div className="flex justify-between items-center mb-3">
                          <div>
                            <h3 className="text-sm font-bold">Choose an emoji</h3>
                            <p className={`text-[10px] ${mutedText}`}>
                              Add some expression to your message!
                            </p>
                          </div>

                          <button
                            onClick={() => setShowEmoji(false)}
                            className={mutedText}
                          >
                            <X size={18} />
                          </button>
                        </div>

                        <div className="grid grid-cols-8 sm:grid-cols-10 gap-2 max-h-48 overflow-y-auto">
                          {emojis.map((emoji, index) => (
                            <button
                              key={index}
                              onClick={() => setMessage(prev => prev + emoji)}
                              className="text-xl p-2 rounded-lg hover:bg-[#d9fdd3] hover:scale-125 transition"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {showAttach && (
                      <div className="mb-3 flex gap-3">
                        <button
                          onClick={() => fileRef.current?.click()}
                          className="flex items-center gap-2 text-xs font-semibold bg-[#d9fdd3] text-[#075e54] px-4 py-3 rounded-xl"
                        >
                          <ImageIcon size={17} /> Image / File
                        </button>

                        <button
                          onClick={() => setShowAttach(false)}
                          className={`p-3 ${mutedText}`}
                        >
                          <X size={17} />
                        </button>
                      </div>
                    )}

                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*,.pdf,.doc,.docx,.txt"
                      onChange={handleFile}
                      className="hidden"
                    />

                    <div className={`flex items-center gap-2 rounded-2xl ${dark ? "bg-[#111b21]" : "bg-[#f0f2f5]"} p-2 focus-within:ring-2 focus-within:ring-[#25d366]/30`}>
                      <button
                        onClick={() => {
                          setShowAttach(!showAttach);
                          setShowEmoji(false);
                        }}
                        className={`p-2 ${mutedText} hover:text-[#128c7e] rounded-lg`}
                        title="Attach file"
                      >
                        <Paperclip size={20} />
                      </button>

                      <button
                        onClick={() => {
                          setShowEmoji(!showEmoji);
                          setShowAttach(false);
                        }}
                        className={`p-2 rounded-lg transition ${showEmoji ? "bg-[#d9fdd3] text-[#075e54]" : `${mutedText} hover:text-[#128c7e]`}`}
                        title="Open emoji picker"
                      >
                        <Smile size={21} />
                      </button>

                      <input
                        value={message}
                        onChange={e => {
                          setMessage(e.target.value);
                          setIsTyping(e.target.value.length > 0);
                        }}
                        onKeyDown={e => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            sendMessage();
                          }
                        }}
                        placeholder="Type a message..."
                        className={`flex-1 min-w-0 bg-transparent outline-none text-sm px-1 ${dark ? "text-white" : "text-[#111b21]"}`}
                      />

                      <button
                        onClick={sendMessage}
                        disabled={!message.trim()}
                        className="w-10 h-10 rounded-full bg-[#128c7e] hover:bg-[#075e54] disabled:opacity-40 text-white flex items-center justify-center transition"
                        title="Send message"
                      >
                        <Send size={18} />
                      </button>
                    </div>

                    <p className={`text-[9px] ${mutedText} mt-2 ml-2`}>
                      Press Enter to send · Shift + Enter for a new line
                    </p>
                  </div>
                </div>

                {showInfo && (
                  <div className={`hidden lg:flex w-[260px] shrink-0 border-l ${borderColor} flex-col items-center p-6`}>
                    <button
                      onClick={() => setShowInfo(false)}
                      className={`self-end ${mutedText}`}
                    >
                      <X size={19} />
                    </button>

                    <div className="w-20 h-20 rounded-full bg-[#d9fdd3] flex items-center justify-center text-5xl mt-5">
                      {activeChat.avatar}
                    </div>

                    <h3 className="font-bold mt-4">{activeChat.name}</h3>
                    <p className={`text-xs ${mutedText} mt-1`}>
                      {activeChat.online ? "Online" : "Offline"}
                    </p>

                    <div className={`w-full border-t ${borderColor} my-6`} />

                    <div className="w-full">
                      <p className="text-xs font-bold mb-3">Chat background</p>

                      <div className="flex flex-wrap gap-2">
                        {backgrounds.map(color => (
                          <button
                            key={color}
                            onClick={() => setChatBackground(color)}
                            style={{ backgroundColor: color }}
                            className={`w-8 h-8 rounded-full border-2 ${chatBackground === color ? "border-[#128c7e]" : "border-transparent"}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className={`w-full border-t ${borderColor} my-6`} />

                    <button
                      onClick={clearChat}
                      className={`w-full flex items-center gap-2 text-sm ${mutedText} py-3 hover:text-[#128c7e]`}
                    >
                      <Archive size={17} /> Clear chat
                    </button>

                    <button
                      onClick={deleteChat}
                      className="w-full flex items-center gap-2 text-sm text-red-500 py-3"
                    >
                      <Trash2 size={17} /> Delete chat
                    </button>
                  </div>
                )}
              </div>
            )}

            {page === "chats" && !activeChat && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-24 h-24 rounded-full bg-[#d9fdd3] flex items-center justify-center text-[#075e54] mb-5">
                  <MessageCircle size={48} />
                </div>

                <h2 className="text-2xl font-bold">Your conversations start here</h2>
                <p className={`text-sm ${mutedText} mt-2`}>
                  Choose a chat or start a new conversation.
                </p>

                <button
                  onClick={addContact}
                  className="mt-5 bg-[#128c7e] text-white px-5 py-3 rounded-xl font-semibold text-sm"
                >
                  <Plus size={16} className="inline mr-2" />
                  New conversation
                </button>
              </div>
            )}

            {page === "status" && (
              <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-3xl font-bold">Status</h2>
                  <p className={`text-sm ${mutedText} mt-2`}>
                    Share a little update with your contacts.
                  </p>

                  <div className={`mt-8 ${dark ? "bg-[#202c33]" : "bg-[#f0f2f5]"} p-5 rounded-2xl flex items-center gap-4`}>
                    <div className="w-14 h-14 rounded-full bg-[#d9fdd3] flex items-center justify-center text-3xl overflow-hidden">
                      {profilePhoto ? (
                        <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                      ) : "🌷"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-bold">{profileName} · My status</p>
                      <p className={`text-xs ${mutedText}`}>{statusText}</p>
                    </div>

                    <button
                      onClick={() => {
                        const next = window.prompt("Write your status:", statusText);
                        if (next !== null) setStatusText(next);
                      }}
                      className="p-3 rounded-xl bg-[#128c7e] text-white"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  <h3 className="font-bold mt-8 mb-4">Recent updates</h3>

                  {chats.filter(chat => chat.online).map(chat => (
                    <div key={chat.id} className={`flex items-center gap-3 p-3 border-b ${borderColor}`}>
                      <div className="w-12 h-12 rounded-full border-2 border-[#25d366] p-1 flex items-center justify-center text-2xl">
                        {chat.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{chat.name}</p>
                        <p className={`text-xs ${mutedText}`}>Today · Recent update</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {page === "calls" && (
              <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-3xl font-bold">Calls</h2>
                  <p className={`text-sm ${mutedText} mt-2`}>
                    Your recent call activity.
                  </p>

                  <button
                    onClick={() => startCall("New contact", "🙂")}
                    className="mt-6 flex items-center gap-2 bg-[#128c7e] text-white px-4 py-3 rounded-xl text-sm font-semibold"
                  >
                    <PhoneCall size={17} /> New call
                  </button>

                  <div className="mt-6 space-y-2">
                    {calls.map((call, index) => (
                      <div key={index} className={`flex items-center gap-4 p-4 rounded-2xl hover:bg-[#f0f2f5] dark:hover:bg-[#374045]`}>
                        <div className="w-12 h-12 rounded-full bg-[#d9fdd3] flex items-center justify-center text-2xl">
                          {call.avatar}
                        </div>

                        <div className="flex-1">
                          <p className="font-bold text-sm">{call.name}</p>
                          <p className={`text-xs ${mutedText}`}>{call.type} · {call.time}</p>
                        </div>

                        <button
                          onClick={() => startCall(call.name, call.avatar)}
                          className="p-3 rounded-xl bg-[#d9fdd3] text-[#075e54]"
                        >
                          <Phone size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {page === "contacts" && (
              <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="max-w-2xl mx-auto">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-3xl font-bold">Contacts</h2>
                      <p className={`text-sm ${mutedText} mt-2`}>
                        People you can connect with.
                      </p>
                    </div>

                    <button
                      onClick={addContact}
                      className="bg-[#128c7e] text-white p-3 rounded-xl"
                    >
                      <UserPlus size={20} />
                    </button>
                  </div>

                  <div className="mt-7 space-y-2">
                    {chats.map(chat => (
                      <button
                        key={chat.id}
                        onClick={() => {
                          setActiveId(chat.id);
                          setPage("chats");
                          setMobileChat(true);
                        }}
                        className={`w-full flex items-center gap-3 p-4 rounded-2xl hover:bg-[#f0f2f5] dark:hover:bg-[#374045] text-left`}
                      >
                        <div className="w-12 h-12 rounded-full bg-[#d9fdd3] flex items-center justify-center text-2xl">
                          {chat.avatar}
                        </div>

                        <div className="flex-1">
                          <p className="font-bold text-sm">{chat.name}</p>
                          <p className={`text-xs ${mutedText}`}>
                            {chat.online ? "Online" : "Offline"}
                          </p>
                        </div>

                        <MessageCircle size={18} className="text-[#128c7e]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {page === "settings" && (
              <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-3xl font-bold">Settings</h2>
                  <p className={`text-sm ${mutedText} mt-2`}>
                    Make TALKSY feel like yours.
                  </p>

                  <div className="mt-8 space-y-4">

                    <div className={`p-5 rounded-2xl ${dark ? "bg-[#202c33]" : "bg-[#f0f2f5]"}`}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-20 h-20 rounded-full bg-[#d9fdd3] flex items-center justify-center text-4xl overflow-hidden shrink-0">
                          {editProfilePhoto ? (
                            <img src={editProfilePhoto} alt="Profile preview" className="w-full h-full object-cover" />
                          ) : "🌷"}
                        </div>

                        <div className="min-w-0">
                          <p className="font-bold">My Profile</p>
                          <p className={`text-xs ${mutedText} mt-1`}>
                            Personalize your name, photo and bio.
                          </p>

                          <div className="flex flex-wrap gap-2 mt-3">
                            <button
                              onClick={() => profilePhotoRef.current?.click()}
                              className="px-3 py-2 rounded-lg bg-[#128c7e] text-white text-xs font-semibold"
                            >
                              <Camera size={14} className="inline mr-1" />
                              Change photo
                            </button>

                            {editProfilePhoto && (
                              <button
                                onClick={() => setEditProfilePhoto("")}
                                className="px-3 py-2 rounded-lg bg-white text-red-500 text-xs font-semibold"
                              >
                                Remove photo
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <input
                        ref={profilePhotoRef}
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePhoto}
                        className="hidden"
                      />

                      <label className="block text-xs font-bold mb-2">
                        Your name
                      </label>

                      <input
                        value={editProfileName}
                        onChange={e => setEditProfileName(e.target.value)}
                        maxLength={35}
                        placeholder="Enter your name"
                        className={`w-full mb-4 px-4 py-3 rounded-xl ${panelBackground} border ${borderColor} outline-none focus:ring-2 focus:ring-[#25d366] text-sm`}
                      />

                      <label className="block text-xs font-bold mb-2">
                        Your bio
                      </label>

                      <textarea
                        value={editProfileBio}
                        onChange={e => setEditProfileBio(e.target.value)}
                        maxLength={150}
                        rows={3}
                        placeholder="Write something about yourself..."
                        className={`w-full px-4 py-3 rounded-xl ${panelBackground} border ${borderColor} outline-none focus:ring-2 focus:ring-[#25d366] text-sm resize-none`}
                      />

                      <p className={`text-right text-[10px] ${mutedText} mt-1`}>
                        {editProfileBio.length}/150
                      </p>

                      <button
                        onClick={saveProfile}
                        className="w-full mt-4 py-3 rounded-xl bg-[#128c7e] hover:bg-[#075e54] text-white font-bold text-sm"
                      >
                        Save Profile Changes
                      </button>
                    </div>

                    <div className={`p-5 rounded-2xl ${dark ? "bg-[#202c33]" : "bg-[#f0f2f5]"} flex items-center justify-between`}>
                      <div className="flex items-center gap-3">
                        <Moon size={20} className="text-[#128c7e]" />
                        <div>
                          <p className="font-bold text-sm">Dark mode</p>
                          <p className={`text-xs ${mutedText}`}>Change the appearance</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setDark(!dark)}
                        className={`w-12 h-7 rounded-full p-1 transition ${dark ? "bg-[#128c7e]" : "bg-[#b8c5c9]"}`}
                      >
                        <span className={`block w-5 h-5 rounded-full bg-white transition ${dark ? "translate-x-5" : ""}`} />
                      </button>
                    </div>

                    <div className={`p-5 rounded-2xl ${dark ? "bg-[#202c33]" : "bg-[#f0f2f5]"} flex items-center justify-between`}>
                      <div className="flex items-center gap-3">
                        <Palette size={20} className="text-[#128c7e]" />
                        <div>
                          <p className="font-bold text-sm">Chat appearance</p>
                          <p className={`text-xs ${mutedText}`}>Change chat wallpaper</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowColors(!showColors)}
                        className="text-sm font-bold text-[#128c7e]"
                      >
                        Choose
                      </button>
                    </div>

                    {showColors && (
                      <div className="flex gap-3 flex-wrap">
                        {backgrounds.map(color => (
                          <button
                            key={color}
                            onClick={() => {
                              setChatBackground(color);
                              setShowColors(false);
                            }}
                            style={{ backgroundColor: color }}
                            className="w-10 h-10 rounded-full border-2 border-[#128c7e]"
                          />
                        ))}
                      </div>
                    )}

                    <div className={`p-5 rounded-2xl ${dark ? "bg-[#202c33]" : "bg-[#f0f2f5]"}`}>
                      <p className="font-bold text-sm">About TALKSY</p>
                      <p className={`text-xs ${mutedText} mt-2`}>
                        A WhatsApp-inspired local chat interface built with React.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>

        <footer className={`hidden md:flex justify-center py-3 text-[10px] tracking-widest ${mutedText}`}>
          TALKSY · EVERY CONVERSATION MATTERS
        </footer>
      </div>
    </div>
  );
}