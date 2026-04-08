import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Database, 
  FileCode, 
  Download, 
  ChevronRight, 
  Layers, 
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Tab = 'overview' | 'model' | 'dataset' | 'notebook';

interface LayerInfo {
  id: string;
  type: string;
  outputShape: string;
  params: number;
  description: string;
}

// --- Constants ---
const ANIMAL_CLASSES = [
  { id: 2, name: 'Bird', icon: '🐦', description: 'Avian species' },
  { id: 3, name: 'Cat', icon: '🐱', description: 'Feline pets' },
  { id: 4, name: 'Deer', icon: '🦌', description: 'Wild ungulates' },
  { id: 5, name: 'Dog', icon: '🐶', description: 'Canine companions' },
  { id: 6, name: 'Frog', icon: '🐸', description: 'Amphibians' },
  { id: 7, name: 'Horse', icon: '🐎', description: 'Equine species' },
];

const MODEL_LAYERS: LayerInfo[] = [
  { id: 'conv1', type: 'Conv2D', outputShape: '(30, 30, 32)', params: 896, description: 'Feature extraction with 32 filters' },
  { id: 'pool1', type: 'MaxPooling2D', outputShape: '(15, 15, 32)', params: 0, description: 'Spatial downsampling' },
  { id: 'conv2', type: 'Conv2D', outputShape: '(13, 13, 64)', params: 18496, description: 'Higher-level feature extraction' },
  { id: 'pool2', type: 'MaxPooling2D', outputShape: '(6, 6, 64)', params: 0, description: 'Spatial downsampling' },
  { id: 'conv3', type: 'Conv2D', outputShape: '(4, 4, 64)', params: 36928, description: 'Complex pattern recognition' },
  { id: 'flatten', type: 'Flatten', outputShape: '(1024)', params: 0, description: 'Vectorization for dense layers' },
  { id: 'dense1', type: 'Dense', outputShape: '(64)', params: 65600, description: 'Fully connected reasoning' },
  { id: 'dense2', type: 'Dense', outputShape: '(6)', params: 390, description: 'Softmax classification (6 classes)' },
];

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 border-l-2 ${
      active 
        ? 'bg-[#141414] text-[#E4E3E0] border-[#141414]' 
        : 'text-[#141414] border-transparent hover:bg-[#D4D3D0]'
    }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-3xl font-serif italic mb-1">{title}</h2>
    {subtitle && <p className="text-sm opacity-60 uppercase tracking-widest font-mono">{subtitle}</p>}
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [notebookContent, setNotebookContent] = useState<string>('');

  useEffect(() => {
    fetch('/cifar10_animal_cnn.ipynb')
      .then(res => res.text())
      .then(text => setNotebookContent(text))
      .catch(err => console.error('Failed to load notebook:', err));
  }, []);

  const handleDownload = () => {
    const blob = new Blob([notebookContent], { type: 'application/x-ipynb+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cifar10_animal_cnn.ipynb';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#141414] flex flex-col bg-[#E4E3E0] z-10">
        <div className="p-6 border-b border-[#141414]">
          <h1 className="text-xl font-serif italic leading-tight">CIFAR-10<br/>Animal Lab</h1>
          <p className="text-[10px] uppercase tracking-widest mt-2 opacity-50 font-mono">v1.0.0 / CNN RESEARCH</p>
        </div>
        
        <nav className="flex-1 py-4">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <SidebarItem 
            icon={Layers} 
            label="Model Architecture" 
            active={activeTab === 'model'} 
            onClick={() => setActiveTab('model')} 
          />
          <SidebarItem 
            icon={Database} 
            label="Dataset Analysis" 
            active={activeTab === 'dataset'} 
            onClick={() => setActiveTab('dataset')} 
          />
          <SidebarItem 
            icon={FileCode} 
            label="Jupyter Notebook" 
            active={activeTab === 'notebook'} 
            onClick={() => setActiveTab('notebook')} 
          />
        </nav>

        <div className="p-4 border-t border-[#141414]">
          <button 
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 py-2 bg-[#141414] text-[#E4E3E0] text-xs uppercase tracking-widest font-mono hover:bg-[#333] transition-colors"
          >
            <Download size={14} />
            Download .ipynb
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#E4E3E0] relative">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#141414 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="max-w-5xl mx-auto p-12 relative">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <SectionHeader title="Project Overview" subtitle="Executive Summary" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <p className="text-lg leading-relaxed">
                      This project focuses on the specialized implementation of a <span className="font-mono font-bold">Convolutional Neural Network (CNN)</span> 
                      optimized for classifying animal species within the CIFAR-10 dataset.
                    </p>
                    <p className="opacity-70">
                      By filtering the standard CIFAR-10 dataset to exclude non-biological classes (airplanes, automobiles, ships, trucks), 
                      we create a focused 6-class classification problem that allows for deeper analysis of biological feature extraction.
                    </p>
                    
                    <div className="flex gap-4 pt-4">
                      <div className="flex-1 p-4 border border-[#141414] bg-white/50">
                        <div className="text-2xl font-mono font-bold">6</div>
                        <div className="text-[10px] uppercase tracking-widest opacity-50">Animal Classes</div>
                      </div>
                      <div className="flex-1 p-4 border border-[#141414] bg-white/50">
                        <div className="text-2xl font-mono font-bold">30k</div>
                        <div className="text-[10px] uppercase tracking-widest opacity-50">Training Samples</div>
                      </div>
                    </div>
                  </div>

                  <div className="border border-[#141414] p-8 bg-[#141414] text-[#E4E3E0]">
                    <h3 className="font-serif italic text-xl mb-4">Key Objectives</h3>
                    <ul className="space-y-4 font-mono text-xs uppercase tracking-wider">
                      <li className="flex gap-3 items-start">
                        <ChevronRight size={14} className="mt-0.5" />
                        <span>Data filtering & remapping for biological focus</span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <ChevronRight size={14} className="mt-0.5" />
                        <span>CNN Architecture design with 3 Conv layers</span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <ChevronRight size={14} className="mt-0.5" />
                        <span>Performance evaluation on animal-only test set</span>
                      </li>
                      <li className="flex gap-3 items-start">
                        <ChevronRight size={14} className="mt-0.5" />
                        <span>Visualization of learning curves</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-16 border-t border-[#141414] pt-12">
                  <h3 className="font-serif italic text-2xl mb-6">Quick Start</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { icon: FileCode, title: 'Notebook', desc: 'View the full Python implementation code.' },
                      { icon: Cpu, title: 'Architecture', desc: 'Inspect the neural network layer structure.' },
                      { icon: Database, title: 'Data', desc: 'Analyze the filtered CIFAR-10 distribution.' }
                    ].map((item, i) => (
                      <div key={i} className="p-6 border border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-all group cursor-pointer">
                        <item.icon size={24} className="mb-4 opacity-50 group-hover:opacity-100" />
                        <h4 className="font-mono font-bold text-sm mb-2">{item.title}</h4>
                        <p className="text-xs opacity-60 group-hover:opacity-80">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'model' && (
              <motion.div
                key="model"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <SectionHeader title="Model Architecture" subtitle="CNN Sequential Structure" />
                
                <div className="border border-[#141414] bg-white/30 overflow-hidden">
                  <div className="grid grid-cols-[40px_1.5fr_1fr_1fr] p-4 border-b border-[#141414] bg-[#141414] text-[#E4E3E0]">
                    <div className="col-header text-[#E4E3E0]">#</div>
                    <div className="col-header text-[#E4E3E0]">Layer Type</div>
                    <div className="col-header text-[#E4E3E0]">Output Shape</div>
                    <div className="col-header text-[#E4E3E0]">Parameters</div>
                  </div>
                  
                  {MODEL_LAYERS.map((layer, idx) => (
                    <div key={layer.id} className="data-row group">
                      <div className="data-value opacity-40 group-hover:opacity-100">{idx + 1}</div>
                      <div className="flex flex-col">
                        <span className="font-bold">{layer.type}</span>
                        <span className="text-[10px] opacity-60 uppercase tracking-tighter">{layer.description}</span>
                      </div>
                      <div className="data-value text-xs">{layer.outputShape}</div>
                      <div className="data-value text-xs">{layer.params.toLocaleString()}</div>
                    </div>
                  ))}

                  <div className="p-6 bg-[#141414] text-[#E4E3E0] flex justify-between items-center">
                    <div className="font-mono text-xs uppercase tracking-widest">Total Trainable Parameters</div>
                    <div className="text-2xl font-mono font-bold">122,310</div>
                  </div>
                </div>

                <div className="mt-12 p-8 border border-[#141414] bg-white/50">
                  <h3 className="font-serif italic text-xl mb-4">Architecture Logic</h3>
                  <p className="text-sm opacity-70 leading-relaxed mb-4">
                    The model utilizes a standard <span className="font-bold">VGG-style</span> architecture with increasing filter depth (32 → 64 → 64). 
                    Each convolutional block is followed by a <span className="font-bold">ReLU</span> activation and <span className="font-bold">MaxPooling</span> to reduce spatial dimensions while retaining critical features.
                  </p>
                  <div className="flex gap-4">
                    <div className="px-3 py-1 border border-[#141414] text-[10px] uppercase font-mono">Input: 32x32x3</div>
                    <div className="px-3 py-1 border border-[#141414] text-[10px] uppercase font-mono">Optimizer: Adam</div>
                    <div className="px-3 py-1 border border-[#141414] text-[10px] uppercase font-mono">Loss: Sparse Categorical</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'dataset' && (
              <motion.div
                key="dataset"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <SectionHeader title="Dataset Analysis" subtitle="CIFAR-10 Animal Subset" />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {ANIMAL_CLASSES.map((cls) => (
                    <div key={cls.id} className="p-6 border border-[#141414] bg-white/50 hover:bg-white transition-colors">
                      <div className="text-4xl mb-4">{cls.icon}</div>
                      <div className="flex justify-between items-end">
                        <div>
                          <h4 className="font-serif italic text-xl">{cls.name}</h4>
                          <p className="text-[10px] uppercase tracking-widest opacity-50">{cls.description}</p>
                        </div>
                        <div className="font-mono text-xs opacity-40">ID: {cls.id}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border border-[#141414] p-8 bg-[#141414] text-[#E4E3E0]">
                  <h3 className="font-serif italic text-xl mb-6">Class Distribution</h3>
                  <div className="space-y-6">
                    {ANIMAL_CLASSES.map((cls) => (
                      <div key={cls.id} className="space-y-2">
                        <div className="flex justify-between text-[10px] uppercase tracking-widest font-mono">
                          <span>{cls.name}</span>
                          <span>5,000 Samples</span>
                        </div>
                        <div className="h-1 bg-white/10 w-full">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-[#E4E3E0]" 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-8 text-[10px] opacity-40 font-mono uppercase tracking-tighter">
                    * Note: CIFAR-10 is perfectly balanced with 5,000 training samples per class.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'notebook' && (
              <motion.div
                key="notebook"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col"
              >
                <div className="flex justify-between items-end mb-8">
                  <SectionHeader title="Jupyter Notebook" subtitle="Implementation Code" />
                  <button 
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 border border-[#141414] text-xs font-mono uppercase tracking-widest hover:bg-[#141414] hover:text-[#E4E3E0] transition-all"
                  >
                    <Download size={14} />
                    Export Source
                  </button>
                </div>

                <div className="border border-[#141414] bg-[#1a1a1a] p-6 rounded-sm shadow-xl overflow-hidden">
                  <div className="flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  <pre className="text-[#d4d4d4] font-mono text-xs overflow-x-auto p-4 bg-[#0d0d0d] max-h-[500px] custom-scrollbar">
                    <code>{notebookContent || 'Loading notebook content...'}</code>
                  </pre>
                </div>
                
                <div className="mt-8 p-6 border border-[#141414] bg-white/50">
                  <div className="flex items-start gap-4">
                    <Info className="mt-1 opacity-50" size={20} />
                    <div>
                      <h4 className="font-bold text-sm mb-1">Notebook Structure</h4>
                      <p className="text-xs opacity-70 leading-relaxed">
                        The notebook follows a linear pipeline: Environment Setup → Data Loading → Filtering → Preprocessing → Model Definition → Training → Evaluation. 
                        It uses TensorFlow 2.x and Matplotlib for visualizations.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0d0d0d;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #444;
        }
      `}</style>
    </div>
  );
}
