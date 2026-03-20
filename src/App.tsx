import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  Menu, 
  X, 
  GraduationCap, 
  Info,
  Search
} from 'lucide-react';
import { grammarData, GrammarSection, GrammarTable, Example } from './data/grammar';

const Table: React.FC<{ table: GrammarTable }> = ({ table }) => (
  <div className="overflow-x-auto my-6 rounded-xl border border-stone-200 bg-white shadow-sm">
    <table className="w-full text-sm text-left">
      <thead className="bg-stone-50 text-stone-600 font-medium border-b border-stone-200">
        <tr>
          {table.headers.map((header, i) => (
            <th key={i} className="px-4 py-3 font-semibold uppercase tracking-wider text-[11px]">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-stone-100">
        {table.rows.map((row, i) => (
          <tr key={i} className="hover:bg-stone-50 transition-colors">
            {row.map((cell, j) => (
              <td key={j} className="px-4 py-3 font-mono text-stone-700">
                {cell.split('-').map((part, k) => (
                  <span key={k} className={k % 2 === 1 ? "text-rose-600 font-bold" : ""}>
                    {part}
                  </span>
                ))}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ExampleBox: React.FC<{ example: Example }> = ({ example }) => (
  <div className="group p-4 bg-stone-50 rounded-xl border border-stone-200 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300 mb-3">
    <div className="flex justify-between items-start mb-1">
      <p className="font-serif italic text-lg text-stone-900 group-hover:text-emerald-900 transition-colors">
        {example.latin}
      </p>
      {example.note && (
        <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 bg-stone-200/50 px-2 py-0.5 rounded">
          {example.note}
        </span>
      )}
    </div>
    <p className="text-stone-600 text-sm leading-relaxed">
      {example.german}
    </p>
  </div>
);

const Section: React.FC<{ section: GrammarSection; level?: number }> = ({ section, level = 0 }) => {
  const TitleTag = (level === 0 ? 'h2' : 'h3') as 'h2' | 'h3';
  const titleClasses = level === 0 
    ? "text-3xl font-bold text-stone-900 mb-4 tracking-tight" 
    : "text-xl font-semibold text-stone-800 mb-3 mt-8 border-l-4 border-emerald-500 pl-4";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <TitleTag className={titleClasses}>{section.title}</TitleTag>
      {section.subtitle && (
        <p className="text-stone-500 font-serif italic mb-4 -mt-2">{section.subtitle}</p>
      )}
      
      {section.content.map((p, i) => (
        <p key={i} className="text-stone-700 leading-relaxed mb-4">
          {p}
        </p>
      ))}

      {section.tables?.map((table, i) => (
        <Table key={i} table={table} />
      ))}

      {section.examples && section.examples.length > 0 && (
        <div className="mt-6">
          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            <BookOpen size={14} /> Beispiele
          </h4>
          <div className="grid gap-2">
            {section.examples.map((ex, i) => (
              <ExampleBox key={i} example={ex} />
            ))}
          </div>
        </div>
      )}

      {section.subsections?.map((sub, i) => (
        <Section key={i} section={sub} level={level + 1} />
      ))}
    </motion.div>
  );
};

export default function App() {
  const [activeId, setActiveId] = useState(grammarData[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeSection = grammarData.find(s => s.id === activeId) || grammarData[0];

  const filteredData = grammarData.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.content.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeId]);

  const handleSectionSelect = useCallback((id: string) => {
    setActiveId(id);
    setIsSidebarOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-900 font-sans selection:bg-emerald-200">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-stone-200 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
            <GraduationCap size={20} />
          </div>
          <span className="font-bold tracking-tight">Latein Master</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-stone-200 z-40 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-stone-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <GraduationCap size={24} />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-none">Latein Master</h1>
                <p className="text-xs text-stone-400 mt-1 font-medium">Grammatik Kurs</p>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
              <input 
                type="text"
                placeholder="Suchen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {filteredData.map((section) => (
              <button
                key={section.id}
                onClick={() => handleSectionSelect(section.id)}
                className={`
                  w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-200 group
                  ${activeId === section.id 
                    ? 'bg-emerald-50 text-emerald-700 font-semibold shadow-sm border border-emerald-100' 
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'}
                `}
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-2 h-2 rounded-full transition-all
                    ${activeId === section.id ? 'bg-emerald-500 scale-125' : 'bg-stone-200 group-hover:bg-stone-400'}
                  `} />
                  <span className="text-sm">{section.title}</span>
                </div>
                <ChevronRight size={14} className={`transition-transform ${activeId === section.id ? 'rotate-90 text-emerald-500' : 'text-stone-300'}`} />
              </button>
            ))}
          </nav>

          <div className="p-6 border-t border-stone-100 bg-stone-50/50">
            <div className="flex items-center gap-3 text-stone-400">
              <Info size={16} />
              <p className="text-[10px] uppercase tracking-widest font-bold">Prima. Band 2</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 pt-24 lg:pt-12 pb-24 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <Section key={activeSection.id} section={activeSection} />
          </AnimatePresence>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
