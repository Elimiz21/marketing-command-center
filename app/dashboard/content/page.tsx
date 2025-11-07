'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { Sparkles, FileText, Video, Image, Mail } from 'lucide-react';

type ContentType = 'blog' | 'video' | 'social' | 'email';

const contentTypes = [
  { id: 'blog', label: 'Blog Post', icon: FileText, color: 'text-holographic-cyan' },
  { id: 'video', label: 'Video Script', icon: Video, color: 'text-holographic-green' },
  { id: 'social', label: 'Social Media', icon: Image, color: 'text-holographic-amber' },
  { id: 'email', label: 'Email Campaign', icon: Mail, color: 'text-holographic-purple' },
];

export default function ContentPage() {
  const [selectedType, setSelectedType] = useState<ContentType>('blog');
  const [brief, setBrief] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');

  const handleGenerate = async () => {
    setGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedContent(`# Generated ${selectedType} content\n\nThis is AI-generated content based on your brief...\n\n${brief}`);
      setGenerating(false);
    }, 2000);
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold holographic-text mb-2 flex items-center gap-3">
            <Sparkles className="w-10 h-10" />
            Content Studio
          </h1>
          <p className="text-slate-400">
            AI-powered content generation with GPT-4 integration
          </p>
        </div>

        {/* Content Type Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {contentTypes.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => setSelectedType(id as ContentType)}
              className={`
                p-6 rounded-2xl backdrop-blur-xl border transition-all duration-200
                ${selectedType === id
                  ? 'bg-white/15 border-white/30'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
                }
              `}
            >
              <Icon className={`w-8 h-8 ${color} mb-3 mx-auto`} />
              <div className="text-sm font-semibold text-white text-center">{label}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-4">Content Brief</h3>

            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder={`Enter your ${selectedType} brief here...\n\nExample: Write a blog post about detecting price manipulation in crypto markets. Target audience: retail traders age 25-35. Focus on educational content with practical examples.`}
              className="w-full h-64 p-4 rounded-xl backdrop-blur-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-holographic-cyan/50 resize-none"
            />

            <div className="mt-4 flex gap-3">
              <GlassButton
                variant="primary"
                size="lg"
                onClick={handleGenerate}
                disabled={!brief || generating}
                className="flex-1"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                {generating ? 'Generating...' : 'Generate with AI'}
              </GlassButton>
            </div>

            {/* Guidelines */}
            <div className="mt-6 p-4 rounded-xl bg-holographic-cyan/10 border border-holographic-cyan/30">
              <h4 className="text-sm font-semibold text-holographic-cyan mb-2">
                Content Guidelines
              </h4>
              <ul className="text-xs text-slate-300 space-y-1">
                <li>• Use diagnostic stance, avoid guarantees</li>
                <li>• Include privacy reassurance</li>
                <li>• Focus on 4-Test Detection System</li>
                <li>• Educational and accessible tone</li>
                <li>• Add compliance disclaimers</li>
              </ul>
            </div>
          </GlassCard>

          {/* Output Section */}
          <GlassCard>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-white">Generated Content</h3>
              {generatedContent && (
                <GlassButton size="sm" variant="secondary">
                  Copy
                </GlassButton>
              )}
            </div>

            <div className="h-64 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 overflow-y-auto">
              {generating ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-pulse text-holographic-cyan">
                    <Sparkles className="w-12 h-12 mb-2 mx-auto" />
                    <div className="text-sm">Generating content...</div>
                  </div>
                </div>
              ) : generatedContent ? (
                <div className="text-slate-300 text-sm whitespace-pre-wrap">
                  {generatedContent}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                  Generated content will appear here
                </div>
              )}
            </div>

            <div className="mt-4 flex gap-3">
              <GlassButton variant="success" className="flex-1" disabled={!generatedContent}>
                Save Draft
              </GlassButton>
              <GlassButton variant="primary" className="flex-1" disabled={!generatedContent}>
                Publish
              </GlassButton>
            </div>
          </GlassCard>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mt-8">
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl font-bold holographic-text mb-1">24</div>
            <div className="text-xs text-slate-400">Generated This Week</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl font-bold holographic-text mb-1">15</div>
            <div className="text-xs text-slate-400">Published</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl font-bold holographic-text mb-1">6</div>
            <div className="text-xs text-slate-400">Scheduled</div>
          </div>
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl font-bold holographic-text mb-1">3</div>
            <div className="text-xs text-slate-400">Draft</div>
          </div>
        </div>
      </div>
    </div>
  );
}
