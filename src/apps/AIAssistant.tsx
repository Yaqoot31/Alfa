import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, Code2, Lightbulb, Bug, FileCode } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

const AI_RESPONSES: Record<string, string[]> = {
  default: [
    "I can help you with coding, debugging, and explaining concepts. What would you like to work on?",
    "I'm your AI coding assistant. Ask me anything about programming, algorithms, or best practices.",
    "Need help with a specific problem? Just describe it and I'll do my best to assist.",
  ],
  code: [
    "Here's a clean implementation:\n\n```javascript\nfunction optimize(arr) {\n  return arr\n    .filter(x => x > 0)\n    .map(x => x * 2)\n    .reduce((a, b) => a + b, 0);\n}\n```\n\nThis uses functional programming patterns for better readability.",
    "You can achieve this with async/await:\n\n```javascript\nasync function fetchData() {\n  try {\n    const res = await fetch('/api/data');\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error('Fetch failed:', err);\n  }\n}\n```",
    "For a React component, consider this pattern:\n\n```tsx\ninterface Props {\n  title: string;\n  onAction: () => void;\n}\n\nexport const Card: React.FC<Props> = ({ title, onAction }) => (\n  <div className=\"card\">\n    <h3>{title}</h3>\n    <button onClick={onAction}>Go</button>\n  </div>\n);\n```",
  ],
  debug: [
    "The issue is likely with async handling. Make sure you're awaiting promises before accessing their results. Try adding `await` before your database call.",
    "Check for null/undefined values before accessing properties. Use optional chaining: `obj?.property?.method()` to prevent runtime errors.",
    "Memory leaks in React often come from unsubscribed event listeners or setState in unmounted components. Use a cleanup function in useEffect.",
  ],
  explain: [
    "**A closure** is a function that remembers the environment in which it was created. This means it has access to variables from its enclosing scope even after that scope has closed.\n\nClosures are fundamental in JavaScript for data privacy, callback patterns, and maintaining state.",
    "**Recursion** is when a function calls itself to solve a problem by breaking it into smaller subproblems. Every recursive function needs a base case to stop the recursion.\n\nExample: calculating factorial - `n! = n * (n-1)!` with base case `0! = 1`.",
    "**The event loop** is JavaScript's mechanism for handling asynchronous operations. It continuously checks if the call stack is empty, then pushes callbacks from the task queue onto the stack for execution.\n\nThis enables non-blocking I/O despite JavaScript being single-threaded.",
  ],
  greeting: [
    "Hello! I'm Alfa AI, your coding assistant. How can I help you today?",
    "Hi there! Ready to code? Ask me about any programming language or concept.",
    "Welcome back! What are we building today?",
  ],
};

const getResponseType = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.match(/^(hi|hello|hey|greetings)/)) return 'greeting';
  if (lower.match(/(bug|error|fix|debug|issue|problem|not working|failed|exception)/)) return 'debug';
  if (lower.match(/(explain|what is|how does|why|concept|pattern|principle)/)) return 'explain';
  if (lower.match(/(code|function|implement|create|write|script|component|class|algorithm)/)) return 'code';
  return 'default';
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hello! I'm Alfa AI, your intelligent coding assistant. I can help you write code, debug issues, explain concepts, and more. What would you like to work on?",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const responseType = getResponseType(input);
    const responses = AI_RESPONSES[responseType] || AI_RESPONSES.default;
    const response = responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1500);
  };

  const formatContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const code = part.replace(/```\w*\n?/, '').replace(/```$/, '');
        return (
          <pre key={i} className="bg-black/50 rounded-lg p-3 my-2 overflow-x-auto scrollbar-thin">
            <code className="text-[11px] font-mono-os text-[#4ADE80]">{code}</code>
          </pre>
        );
      }
      return <span key={i} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  const quickActions = [
    { label: 'Write Code', icon: Code2, prompt: 'Help me write a function to sort an array of objects by a specific key' },
    { label: 'Debug', icon: Bug, prompt: 'I have a bug where my API calls are returning undefined. How do I debug this?' },
    { label: 'Explain', icon: Lightbulb, prompt: 'Explain how closures work in JavaScript' },
    { label: 'Refactor', icon: FileCode, prompt: 'Refactor this code to use modern ES6+ features' },
  ];

  return (
    <div className="h-full flex flex-col bg-[#0B0F19]/60">
      {/* Header */}
      <div className="h-12 border-b border-white/5 flex items-center px-4 bg-gradient-to-r from-[#00F0FF]/5 to-[#8B5CF6]/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#00F0FF]" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-white">Alfa AI</h3>
            <p className="text-[10px] text-gray-400">Coding Assistant</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
          <span className="text-[10px] text-[#4ADE80]">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'assistant' ? 'bg-[#00F0FF]/10' : 'bg-white/10'
            }`}>
              {msg.role === 'assistant' ? (
                <Bot className="w-3.5 h-3.5 text-[#00F0FF]" />
              ) : (
                <User className="w-3.5 h-3.5 text-gray-300" />
              )}
            </div>
            <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
              msg.role === 'assistant' 
                ? 'bg-white/5 text-gray-200 border border-white/5' 
                : 'bg-[#00F0FF]/10 text-white border border-[#00F0FF]/20'
            }`}>
              {formatContent(msg.content)}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-[#00F0FF]/10 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3.5 h-3.5 text-[#00F0FF]" />
            </div>
            <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/5">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-thin">
        {quickActions.map(action => (
          <button
            key={action.label}
            onClick={() => { setInput(action.prompt); }}
            className="flex items-center gap-1 px-2 py-1 bg-white/5 rounded-lg text-[10px] text-gray-300 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap"
          >
            <action.icon className="w-3 h-3" />
            {action.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2 border border-white/10 focus-within:border-[#00F0FF]/30 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything about coding..."
            className="flex-1 bg-transparent text-xs text-white placeholder-gray-500 outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-1.5 rounded-lg bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-colors disabled:opacity-30"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
