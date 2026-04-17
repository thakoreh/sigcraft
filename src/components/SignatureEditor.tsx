'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { SignatureData, DEFAULT_DATA, SIGNATURE_FIELDS, SOCIAL_PLATFORMS, TEMPLATES, FONT_OPTIONS } from '@/lib/types';
import { generateSignature } from '@/lib/templates';

// Pro unlock state (simulated with localStorage)
function useProState() {
  const [isPro, setIsPro] = useState(false);
  useEffect(() => {
    setIsPro(localStorage.getItem('sigcraft_pro') === 'true');
  }, []);
  const unlock = () => {
    localStorage.setItem('sigcraft_pro', 'true');
    setIsPro(true);
  };
  return { isPro, unlock };
}

export default function SignatureEditor() {
  const [data, setData] = useState<SignatureData>(DEFAULT_DATA);
  const [activeTab, setActiveTab] = useState<'details' | 'social' | 'style' | 'template'>('details');
  const [copied, setCopied] = useState(false);
  const [exportMode, setExportMode] = useState<'html' | 'text' | 'gmail'>('html');
  const previewRef = useRef<HTMLDivElement>(null);
  const { isPro, unlock } = useProState();

  const updateField = useCallback((field: string, value: string | number) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateSocial = useCallback((platform: string, value: string) => {
    setData(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [platform]: value },
    }));
  }, []);

  const signatureHtml = generateSignature(data);

  const copyToClipboard = useCallback(async (mode: 'html' | 'text' | 'gmail') => {
    try {
      if (mode === 'html') {
        await navigator.clipboard.writeText(signatureHtml);
      } else if (mode === 'text') {
        const div = document.createElement('div');
        div.innerHTML = signatureHtml;
        await navigator.clipboard.writeText(div.textContent || div.innerText);
      } else if (mode === 'gmail') {
        // Copy as rich text for Gmail paste
        const blob = new Blob([signatureHtml], { type: 'text/html' });
        const item = new ClipboardItem({ 'text/html': blob });
        await navigator.clipboard.write([item]);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = signatureHtml;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [signatureHtml]);

  const tabs = [
    { id: 'details' as const, label: 'Details', icon: '👤' },
    { id: 'social' as const, label: 'Social', icon: '🔗' },
    { id: 'style' as const, label: 'Style', icon: '🎨' },
    { id: 'template' as const, label: 'Templates', icon: '📐' },
  ];

  const colorPresets = [
    '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#84cc16',
    '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#6b7280',
    '#1e293b', '#000000',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-gray-950 dark:to-indigo-950">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="font-bold text-lg text-gray-900 dark:text-white">SigCraft</span>
            {isPro && <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2 py-0.5 rounded-full">PRO</span>}
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">Home</a>
            <a href="#pricing" className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">Pricing</a>
            {!isPro && (
              <button
                onClick={unlock}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity"
              >
                Unlock Pro ✨
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <div className="space-y-4">
            {/* Tabs */}
            <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  <span className="hidden sm:inline">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
              {activeTab === 'details' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Contact Details</h3>
                  {SIGNATURE_FIELDS.map(field => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        {field.label}
                        {field.pro && !isPro && <span className="ml-1 text-xs text-amber-500">PRO</span>}
                      </label>
                      {field.type === 'textarea' ? (
                        <textarea
                          value={data[field.name as keyof SignatureData] as string}
                          onChange={e => updateField(field.name, e.target.value)}
                          placeholder={field.placeholder}
                          disabled={field.pro && !isPro}
                          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 text-sm"
                          rows={2}
                        />
                      ) : (
                        <input
                          type={field.type}
                          value={data[field.name as keyof SignatureData] as string}
                          onChange={e => updateField(field.name, e.target.value)}
                          placeholder={field.placeholder}
                          disabled={field.pro && !isPro}
                          className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 text-sm"
                        />
                      )}
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Photo URL</label>
                    <input
                      type="url"
                      value={data.photoUrl}
                      onChange={e => updateField('photoUrl', e.target.value)}
                      placeholder="https://example.com/photo.jpg"
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                    <p className="text-xs text-gray-400 mt-1">Square image recommended (200x200px minimum)</p>
                  </div>
                </div>
              )}

              {activeTab === 'social' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Social Links</h3>
                  {SOCIAL_PLATFORMS.map(platform => (
                    <div key={platform.name}>
                      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        <span className="inline-flex items-center gap-2">
                          <span className="w-6 h-6 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
                            {platform.icon}
                          </span>
                          {platform.label}
                        </span>
                      </label>
                      <input
                        type="url"
                        value={data.socialLinks[platform.name] || ''}
                        onChange={e => updateSocial(platform.name, e.target.value)}
                        placeholder={platform.placeholder}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'style' && (
                <div className="space-y-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Style Settings</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Primary Color</label>
                    <div className="flex flex-wrap gap-2">
                      {colorPresets.map(color => (
                        <button
                          key={color}
                          onClick={() => updateField('primaryColor', color)}
                          className={`w-8 h-8 rounded-lg border-2 transition-transform hover:scale-110 ${
                            data.primaryColor === color ? 'border-gray-900 dark:border-white scale-110' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                      <input
                        type="color"
                        value={data.primaryColor}
                        onChange={e => updateField('primaryColor', e.target.value)}
                        className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                      Font Size: {data.fontSize}px
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="18"
                      value={data.fontSize}
                      onChange={e => updateField('fontSize', Number(e.target.value))}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Font Family</label>
                    <select
                      value={data.fontFamily}
                      onChange={e => updateField('fontFamily', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 text-sm"
                    >
                      {FONT_OPTIONS.map(f => (
                        <option key={f.value} value={f.value}>{f.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {activeTab === 'template' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Choose Template</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {TEMPLATES.map(tmpl => {
                      const isLocked = tmpl.pro && !isPro;
                      return (
                        <button
                          key={tmpl.id}
                          onClick={() => !isLocked && updateField('templateId', tmpl.id)}
                          disabled={isLocked}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            data.templateId === tmpl.id
                              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30'
                              : isLocked
                              ? 'border-gray-200 dark:border-gray-800 opacity-60 cursor-not-allowed'
                              : 'border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700'
                          }`}
                        >
                          <div className="text-2xl mb-2">{tmpl.preview}</div>
                          <div className="font-medium text-sm text-gray-900 dark:text-white">
                            {tmpl.name}
                            {isLocked && <span className="ml-1 text-xs text-amber-500">PRO</span>}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{tmpl.category}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Preview Panel */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">Live Preview</h3>
                <div className="flex gap-2">
                  {(['html', 'text', 'gmail'] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setExportMode(mode)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                        exportMode === mode
                          ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300'
                          : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                      }`}
                    >
                      {mode.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-6" ref={previewRef}>
                <div className="bg-white rounded-xl border border-gray-100 p-6 min-h-[120px]">
                  {exportMode === 'text' ? (
                    <div className="whitespace-pre-wrap text-sm text-gray-700" id="text-preview">
                      {(() => {
                        if (typeof document !== 'undefined') {
                          const div = document.createElement('div');
                          div.innerHTML = signatureHtml;
                          return div.textContent || div.innerText;
                        }
                        return signatureHtml;
                      })()}
                    </div>
                  ) : (
                    <div dangerouslySetInnerHTML={{ __html: signatureHtml }} />
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => copyToClipboard(exportMode)}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                  copied
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90'
                }`}
              >
                {copied ? '✓ Copied!' : `Copy ${exportMode === 'gmail' ? 'for Gmail' : exportMode === 'text' ? 'Plain Text' : 'HTML'}`}
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([signatureHtml], { type: 'text/html' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${data.fullName.replace(/\s+/g, '-').toLowerCase()}-signature.html`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="py-3 px-6 rounded-xl font-semibold text-sm border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Download
              </button>
            </div>

            {/* Setup Instructions */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">How to Add Your Signature</h4>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">1</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Click <strong className="text-gray-900 dark:text-white">Copy for Gmail</strong> above to copy as rich text
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">2</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Open Gmail → Settings → See all settings → Signature → Paste (Ctrl/Cmd+V)
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">3</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    For Outlook: Copy HTML, go to Settings → Mail → Compose → Email Signature → paste
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
