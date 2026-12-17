import { useState } from 'react';
import { Bot, FileText, Lock, Send, Sparkles, Tag } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import PreviewBanner from '../components/ui/PreviewBanner';
import { SAMPLE_AI_PRESETS } from '../data/mockData';
import { useApp } from '../context/useApp';

export default function RakshaAiPage() {
  const { notify } = useApp();
  const [messages, setMessages] = useState([
    {
      id: 'ai-welcome',
      role: 'assistant',
      text: 'Hello! I am Raksha AI, your intelligent personal safety companion. I assist with everyday preventive guidance, structured emergency summaries, and report categorization. Critical SOS triggers never wait on AI.',
    },
  ]);
  const [input, setInput] = useState('');
  const [incidentDraft, setIncidentDraft] = useState('');
  const [categoryPreview, setCategoryPreview] = useState(null);

  const sendMessage = (promptText, presetResponse) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const replyText =
      presetResponse ||
      `Preview guidance for "${trimmed}":\n• Stay along well-lit primary corridors with open public hubs.\n• Enable Guardian Circle location sharing only with your consent.\n• Live LLM API responses will connect securely through Spring Boot.`;

    const botMsg = { id: `a-${Date.now() + 1}`, role: 'assistant', text: replyText };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleCategorizePreview = (e) => {
    e.preventDefault();
    if (incidentDraft.trim().length < 10) {
      notify({
        title: 'Description too short',
        message: 'Enter at least 10 characters to preview incident categorization.',
        variant: 'warning',
      });
      return;
    }

    const lower = incidentDraft.toLowerCase();
    let category = 'General Safety Concern';
    let severity = 'Medium';

    if (lower.includes('light') || lower.includes('dark') || lower.includes('lamp')) {
      category = 'Poor Street Lighting / Infrastructure';
    } else if (lower.includes('follow') || lower.includes('stalk') || lower.includes('harass')) {
      category = 'Harassment / Stalking';
      severity = 'High';
    } else if (lower.includes('bus') || lower.includes('metro') || lower.includes('cab')) {
      category = 'Transit / Commute Safety';
    }

    setCategoryPreview({
      category,
      severity,
      summary: 'Preview classification based on local keywords. Live LLM categorization will run server-side.',
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-[#f6f1fc] px-3.5 py-1 text-xs font-semibold text-[#662e82]">
            <Bot className="h-3.5 w-3.5" />
            Personal Safety Companion
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#2a1735]">Raksha AI</h1>
          <p className="mt-1 text-sm text-[#5c436b]">
            Your intelligent personal safety companion for travel guidance, post-incident summaries, and report
            categorization.
          </p>
        </div>

        <PreviewBanner text="Guidance replies and categorization here are interactive UI previews until connected to the backend LLM endpoint." />

        <div className="flex items-start gap-3 rounded-2xl border border-[#d8c4f0] bg-gradient-to-r from-[#361647] to-[#5a2575] p-4 text-xs text-[#f2e5fb]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#fdece4]" />
          <p>
            <span className="font-bold text-white">Safety Boundary:</span> Raksha AI is never called during SilentShield
            SOS activation. Emergency dispatch remains 100% deterministic.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <Card tone="lavender" className="lg:col-span-7 flex flex-col">
            <CardHeader
              title="Safety Guidance & Summary Chat"
              subtitle="Choose a prompt or ask a journey planning question"
            />

            <div className="mb-4 flex flex-wrap gap-2">
              {SAMPLE_AI_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => sendMessage(preset.prompt, preset.response)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d8c4f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#662e82] hover:bg-[#f6f1fc] transition-colors cursor-pointer"
                >
                  <Sparkles className="h-3 w-3 text-[#c47488]" />
                  <span>{preset.title}</span>
                </button>
              ))}
            </div>

            <div className="flex-1 space-y-3 rounded-2xl border border-[#e3d3f4] bg-white/85 p-4 max-h-96 overflow-y-auto">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-gradient-to-r from-[#5a2575] to-[#7c3f99] text-white shadow-sm'
                        : 'border border-[#eadff5] bg-[#fdf9f6] text-[#2a1735]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="mt-4 flex gap-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for commute safety tips or emergency checklist..."
                className="flex-1 rounded-full border border-[#decff0] bg-white px-4 py-2.5 text-sm focus:border-[#662e82] focus:outline-none"
              />
              <Button type="submit" variant="purple" icon={Send}>
                Send
              </Button>
            </form>
          </Card>

          <Card tone="peach" className="lg:col-span-5">
            <CardHeader
              title="Incident Categorization Helper"
              subtitle="Preview how reports are tagged for SafeSense & CampusRakshak"
            />
            <form onSubmit={handleCategorizePreview} className="space-y-4">
              <div>
                <label htmlFor="ai-draft" className="block text-xs font-semibold text-[#361647]">
                  Incident Description
                </label>
                <textarea
                  id="ai-draft"
                  rows={4}
                  value={incidentDraft}
                  onChange={(e) => setIncidentDraft(e.target.value)}
                  placeholder="Example: Two streetlamps near the south hostel gate have been dark for three nights..."
                  className="mt-1.5 w-full rounded-2xl border border-[#e7d2c6] bg-white px-3.5 py-2.5 text-sm focus:border-[#662e82] focus:outline-none"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full" icon={Tag}>
                Preview Categorization
              </Button>
            </form>

            {categoryPreview && (
              <div className="mt-5 rounded-2xl border border-[#d8c4f0] bg-white/95 p-4 space-y-2 animate-fade-in-up">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2a1735]">
                  <FileText className="h-4 w-4 text-[#662e82]" />
                  <span>Suggested Classification (Preview)</span>
                </div>
                <p className="text-sm font-bold text-[#662e82]">{categoryPreview.category}</p>
                <p className="text-xs font-semibold text-[#361647]">Estimated Severity: {categoryPreview.severity}</p>
                <p className="text-xs text-[#6d527d]">{categoryPreview.summary}</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
