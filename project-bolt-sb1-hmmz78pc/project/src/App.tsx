import { useState, useRef, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Send, Bot, User, Search, MapPin, GraduationCap, BookOpen, Globe, Euro } from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface University {
  id: string;
  name: string;
  city: string;
  state: string;
  type: string;
  tuition_fees: string;
  language: string;
  programs: string[];
  ranking: string | null;
  website: string | null;
  description: string | null;
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  universities?: University[];
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m your German University Finder Bot. Ask me about master\'s programs in Germany! For example:\n\n• "Show me computer science programs"\n• "Universities in Munich or Berlin"\n• "Public universities with no tuition"\n• "English-taught programs in AI"\n\nWhat would you like to know?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const searchUniversities = async (query: string): Promise<University[]> => {
    const queryLower = query.toLowerCase();

    let supabaseQuery = supabase.from('german_universities').select('*');

    const programKeywords = ['computer science', 'ai', 'artificial intelligence', 'data', 'engineering', 'mba', 'business', 'physics', 'economics', 'medicine', 'biology', 'chemistry', 'mathematics', 'law', 'psychology', 'architecture', 'renewable', 'environmental', 'aerospace', 'automotive', 'mechanical', 'electrical', 'civil'];
    const cityKeywords = ['munich', 'berlin', 'hamburg', 'frankfurt', 'heidelberg', 'stuttgart', 'aachen', 'dresden', 'leipzig', 'freiburg', 'bonn', 'erlangen'];
    const typeKeywords = ['public', 'private', 'free', 'no tuition', 'affordable'];
    const langKeywords = ['english', 'german', 'english-taught'];

    let hasProgramFilter = false;
    let hasCityFilter = false;
    let hasTypeFilter = false;
    let hasLangFilter = false;

    for (const kw of programKeywords) {
      if (queryLower.includes(kw)) {
        hasProgramFilter = true;
        break;
      }
    }

    for (const kw of cityKeywords) {
      if (queryLower.includes(kw)) {
        hasCityFilter = true;
        break;
      }
    }

    if (queryLower.includes('public') || queryLower.includes('free') || queryLower.includes('no tuition') || queryLower.includes('affordable')) {
      hasTypeFilter = true;
    }

    if (queryLower.includes('private') || queryLower.includes('expensive') || queryLower.includes('premium')) {
      hasTypeFilter = true;
    }

    if (queryLower.includes('english') || queryLower.includes('english-taught')) {
      hasLangFilter = true;
    }

    let results: University[] = [];

    if (hasProgramFilter) {
      const { data } = await supabaseQuery;
      results = data?.filter(u =>
        u.programs.some((p: string) => p.toLowerCase().includes(queryLower) || queryLower.includes(p.toLowerCase()))
      ) || [];
    }

    if (hasCityFilter) {
      const { data } = await supabase.from('german_universities').select('*');
      const cityResults = data?.filter(u =>
        u.city.toLowerCase().includes(queryLower.split(' ').find(w => cityKeywords.includes(w)) || '') ||
        queryLower.includes(u.city.toLowerCase())
      ) || [];
      results = [...results, ...cityResults.filter(r => !results.find(e => e.id === r.id))];
    }

    if (hasTypeFilter) {
      if (queryLower.includes('public') || queryLower.includes('free') || queryLower.includes('no tuition') || queryLower.includes('affordable')) {
        const { data } = await supabase.from('german_universities').select('*').eq('type', 'public');
        results = [...results, ...(data?.filter(r => !results.find(e => e.id === r.id)) || [])];
      } else if (queryLower.includes('private')) {
        const { data } = await supabase.from('german_universities').select('*').eq('type', 'private');
        results = [...results, ...(data?.filter(r => !results.find(e => e.id === r.id)) || [])];
      }
    }

    if (hasLangFilter) {
      const { data } = await supabase.from('german_universities').select('*');
      const langResults = data?.filter(u =>
        u.language.toLowerCase().includes('english')
      ) || [];
      results = [...results, ...langResults.filter(r => !results.find(e => e.id === r.id))];
    }

    if (!hasProgramFilter && !hasCityFilter && !hasTypeFilter && !hasLangFilter) {
      const { data } = await supabase.from('german_universities').select('*');
      results = data?.filter(u =>
        u.programs.some((p: string) => p.toLowerCase().includes(queryLower)) ||
        u.name.toLowerCase().includes(queryLower) ||
        u.city.toLowerCase().includes(queryLower) ||
        u.state.toLowerCase().includes(queryLower) ||
        u.description?.toLowerCase().includes(queryLower)
      ) || [];
    }

    return results;
  };

  const generateBotResponse = (universities: University[], query: string): string => {
    const queryLower = query.toLowerCase();

    if (universities.length === 0) {
      return `I couldn't find universities matching "${query}". Try asking about specific programs like "Computer Science", cities like "Munich or Berlin", or types like "public universities".`;
    }

    if (queryLower.includes('computer science') || queryLower.includes('cs')) {
      return `I found ${universities.length} universit${universities.length === 1 ? 'y' : 'ies'} with Computer Science programs in Germany. Here are the results:`;
    }

    if (queryLower.includes('ai') || queryLower.includes('artificial intelligence')) {
      return `I found ${universities.length} universit${universities.length === 1 ? 'y' : 'ies'} offering AI and related programs. Germany has excellent AI research at these institutions:`;
    }

    if (queryLower.includes('engineering')) {
      return `I found ${universities.length} engineering-focused universit${universities.length === 1 ? 'y' : 'ies'} in Germany. German engineering education is world-renowned:`;
    }

    if (queryLower.includes('mba') || queryLower.includes('business')) {
      return `I found ${universities.length} universit${universities.length === 1 ? 'y' : 'ies'} offering MBA and business programs. Many top business schools are located in major German cities:`;
    }

    if (queryLower.includes('public') || queryLower.includes('free') || queryLower.includes('no tuition')) {
      return `I found ${universities.length} public universit${universities.length === 1 ? 'y' : 'ies'} with minimal fees. Public universities in Germany charge only nominal semester fees:`;
    }

    if (queryLower.includes('private')) {
      return `I found ${universities.length} private universit${universities.length === 1 ? 'y' : 'ies'} in Germany. These offer more specialized programs with tuition fees:`;
    }

    if (queryLower.includes('english')) {
      return `I found ${universities.length} universit${universities.length === 1 ? 'y' : 'ies'} offering English-taught programs. Many German master's programs are fully taught in English:`;
    }

    return `I found ${universities.length} universit${universities.length === 1 ? 'y' : 'ies'} matching your search. Here are the results:`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const universities = await searchUniversities(input.trim());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateBotResponse(universities, input.trim()),
        universities
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: 'Sorry, I encountered an error searching our database. Please try again.'
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setLoading(false);
  };

  const formatMessageContent = (content: string) => {
    return content.split('\n').map((line, i) => (
      <span key={i}>
        {line}
        {i < content.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Search className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">German University Finder</h1>
            <p className="text-sm text-slate-400">AI-Powered Master's Program Search</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-first' : ''}`}>
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-700/50 text-slate-200 border border-slate-600/50'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{formatMessageContent(message.content)}</p>
                </div>

                {message.universities && message.universities.length > 0 && (
                  <div className="mt-3 space-y-3">
                    {message.universities.map((uni) => (
                      <div
                        key={uni.id}
                        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:border-amber-500/50 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-white">{uni.name}</h3>
                              {uni.ranking && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium">
                                  {uni.ranking}
                                </span>
                              )}
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                uni.type === 'public'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-blue-500/20 text-blue-400'
                              }`}>
                                {uni.type}
                              </span>
                            </div>

                            <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-400">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {uni.city}, {uni.state}
                              </span>
                              <span className="flex items-center gap-1">
                                <Euro className="w-3 h-3" />
                                {uni.tuition_fees}
                              </span>
                              <span className="flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                {uni.language}
                              </span>
                            </div>

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {uni.programs.map((prog, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 rounded bg-slate-700/50 text-slate-300 text-xs"
                                >
                                  {prog}
                                </span>
                              ))}
                            </div>

                            {uni.description && (
                              <p className="mt-2 text-xs text-slate-400">{uni.description}</p>
                            )}
                          </div>

                          <div className="flex flex-col gap-2 flex-shrink-0">
                            {uni.website && (
                              <a
                                href={uni.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-900 text-xs font-medium transition-colors"
                              >
                                Visit
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {message.type === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-600 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-700/50 rounded-2xl px-4 py-3 border border-slate-600/50">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-slate-700/50 bg-slate-800/50 backdrop-blur-sm p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about master's programs in Germany..."
              className="flex-1 bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 transition-all"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium flex items-center gap-2 hover:from-amber-400 hover:to-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-amber-500/20"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2 justify-center">
            {['Computer Science', 'Public universities', 'English programs', 'Munich or Berlin', 'Engineering'].map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setInput(suggestion)}
                className="px-3 py-1.5 rounded-lg bg-slate-700/30 border border-slate-600/30 text-slate-400 text-xs hover:bg-slate-700/50 hover:text-slate-300 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
