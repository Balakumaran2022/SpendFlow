import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Settings as SettingsIcon, Bell, Palette, Sun, Moon, Monitor, 
  Check, RotateCcw, Sparkles, Sliders, Eye, Save
} from "lucide-react";
import { useTheme, resolveIsDark } from '../context/ThemeContext';
import { THEME_PRESETS, ACCENT_COLORS, DEFAULT_CUSTOMIZATION } from '../constants/themes';

export default function Settings() {
  const { customization, updateCustomization, resetCustomization } = useTheme();
  const [activeTab, setActiveTab] = useState('appearance');
  const [draft, setDraft] = useState(customization);
  const [toast, setToast] = useState(null);

  const tabs = [
    { id: 'appearance', label: 'Appearance & Customization', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleDraftChange = (patch) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    // Live apply immediately so user experiences instant feedback
    updateCustomization(next);
  };

  const handlePresetSelect = (preset) => {
    const next = { ...draft, preset: preset.id, accent: preset.accent };
    setDraft(next);
    updateCustomization(next);
  };

  const handleSave = () => {
    updateCustomization(draft);
    showToast('Theme & appearance preferences saved!');
  };

  const handleReset = () => {
    setDraft(DEFAULT_CUSTOMIZATION);
    resetCustomization();
    showToast('Reset to default Expensio theme.');
  };

  // Compute live preview palette from draft
  const previewIsDark = resolveIsDark(draft.mode);
  const previewPreset = THEME_PRESETS.find(p => p.id === draft.preset) || THEME_PRESETS[0];
  const previewPalette = previewIsDark ? previewPreset.dark : previewPreset.light;
  const previewRadius = { small: '8px', medium: '16px', large: '22px' }[draft.radius] || '16px';

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 py-4 sm:py-8 space-y-6 pb-24 md:pb-10">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 z-50 px-5 py-3 rounded-2xl shadow-xl bg-emerald-600 text-white flex items-center gap-2.5 text-xs sm:text-sm font-semibold animate-in fade-in slide-in-from-top-3">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 sm:p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-xs">
          <SettingsIcon className="w-6 h-6" style={{ color: 'var(--accent-primary)' }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-main)]">
            Settings & Appearance
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Personalize Expensio themes, colors, layout, and notifications.
          </p>
        </div>
      </div>

      {/* Horizontal Mobile Tabs / Desktop Sidebar Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                active
                  ? 'text-white border-transparent shadow-md'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-main)]'
              }`}
              style={active ? { backgroundColor: 'var(--accent-primary)' } : undefined}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'appearance' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6">
          
          {/* Left 2 Columns: Controls */}
          <div className="xl:col-span-2 space-y-5">

            {/* A. Theme Mode */}
            <Card className="bg-[var(--bg-card)] border border-[var(--border-subtle)]">
              <CardHeader className="pb-3 border-b border-[var(--border-subtle)]">
                <CardTitle className="text-sm sm:text-base font-bold flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-500" />
                  A. Theme Mode
                </CardTitle>
                <CardDescription className="text-xs text-[var(--text-secondary)]">
                  Choose Light, Dark, or automatically match your device system theme.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-5">
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    { id: 'light', label: 'Light Mode', icon: Sun },
                    { id: 'dark', label: 'Dark Mode', icon: Moon },
                    { id: 'system', label: 'System', icon: Monitor },
                  ].map(({ id, label, icon: Icon }) => {
                    const active = draft.mode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleDraftChange({ mode: id })}
                        className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? 'text-white border-transparent shadow-sm'
                            : 'bg-[var(--bg-input)] text-[var(--text-main)] border-[var(--border-subtle)] hover:opacity-90'
                        }`}
                        style={active ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* B. 12 Color Theme Presets */}
            <Card className="bg-[var(--bg-card)] border border-[var(--border-subtle)]">
              <CardHeader className="pb-3 border-b border-[var(--border-subtle)]">
                <CardTitle className="text-sm sm:text-base font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  B. Color Theme Presets (12 Themes)
                </CardTitle>
                <CardDescription className="text-xs text-[var(--text-secondary)]">
                  Every preset adapts smoothly across both Light Mode and Dark Mode.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const active = draft.preset === preset.id;
                    const pColors = previewIsDark ? preset.dark : preset.light;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handlePresetSelect(preset)}
                        className={`relative p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                          active
                            ? 'ring-2 ring-offset-1 ring-offset-transparent'
                            : 'border-[var(--border-subtle)] hover:scale-[1.02]'
                        }`}
                        style={{
                          backgroundColor: pColors.card,
                          borderColor: active ? preset.accent : pColors.border,
                          ringColor: preset.accent,
                        }}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: preset.accent }} />
                            <span className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: pColors.main }} />
                          </div>
                          {active && (
                            <span className="w-5 h-5 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: preset.accent }}>
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-bold truncate" style={{ color: previewIsDark ? '#F8FAFC' : '#0F172A' }}>
                          {preset.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* C. Accent Color */}
            <Card className="bg-[var(--bg-card)] border border-[var(--border-subtle)]">
              <CardHeader className="pb-3 border-b border-[var(--border-subtle)]">
                <CardTitle className="text-sm sm:text-base font-bold flex items-center gap-2">
                  <Palette className="w-4 h-4 text-blue-500" />
                  C. Accent Color
                </CardTitle>
                <CardDescription className="text-xs text-[var(--text-secondary)]">
                  Customize buttons, highlights, active navigation, and progress indicators.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 flex flex-wrap items-center gap-3">
                {ACCENT_COLORS.map((color) => {
                  const active = draft.accent.toLowerCase() === color.value.toLowerCase();
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => handleDraftChange({ accent: color.value })}
                      title={color.name}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                        active ? 'scale-110 ring-2 ring-offset-2 ring-slate-400' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.value }}
                    >
                      {active && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}

                <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] cursor-pointer text-xs font-semibold">
                  <input
                    type="color"
                    value={draft.accent}
                    onChange={(e) => handleDraftChange({ accent: e.target.value })}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span>Custom ({draft.accent.toUpperCase()})</span>
                </label>
              </CardContent>
            </Card>

            {/* D. UI Appearance Customization */}
            <Card className="bg-[var(--bg-card)] border border-[var(--border-subtle)]">
              <CardHeader className="pb-3 border-b border-[var(--border-subtle)]">
                <CardTitle className="text-sm sm:text-base font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-500" />
                  D. UI Appearance & Layout
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'radius', label: 'Border Radius', options: ['small', 'medium', 'large'] },
                  { key: 'cardStyle', label: 'Card Style', options: ['flat', 'elevated', 'glass'] },
                  { key: 'density', label: 'Spacing Density', options: ['compact', 'comfortable'] },
                  { key: 'animation', label: 'Animations', options: ['off', 'subtle', 'smooth'] },
                  { key: 'fontSize', label: 'Font Size', options: ['small', 'medium', 'large'] },
                ].map(({ key, label, options }) => (
                  <div key={key} className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {label}
                    </label>
                    <div className="flex gap-1.5 bg-[var(--bg-input)] p-1 rounded-xl border border-[var(--border-subtle)]">
                      {options.map((opt) => {
                        const active = draft[key] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleDraftChange({ [key]: opt })}
                            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                              active ? 'text-white shadow-xs' : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                            }`}
                            style={active ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Live Theme Preview + Actions */}
          <div className="space-y-4">
            <Card className="bg-[var(--bg-card)] border border-[var(--border-subtle)] sticky top-20">
              <CardHeader className="pb-3 border-b border-[var(--border-subtle)]">
                <CardTitle className="text-sm sm:text-base font-bold flex items-center gap-2">
                  <Eye className="w-4 h-4 text-blue-500" />
                  Live Theme Preview
                </CardTitle>
                <CardDescription className="text-xs text-[var(--text-secondary)]">
                  Real-time preview of cards, inputs, charts, and buttons.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                {/* Preview Canvas */}
                <div
                  className="p-4 space-y-3 border transition-all"
                  style={{
                    backgroundColor: previewPalette.main,
                    borderColor: previewPalette.border,
                    borderRadius: previewRadius,
                    color: previewIsDark ? '#F8FAFC' : '#0F172A',
                  }}
                >
                  {/* Mini Header */}
                  <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: previewPalette.border }}>
                    <span className="font-extrabold text-xs tracking-tight">
                      Expens<span style={{ color: draft.accent }}>io</span>
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full text-white font-bold" style={{ backgroundColor: draft.accent }}>
                      {previewPreset.name}
                    </span>
                  </div>

                  {/* Mini KPI Card */}
                  <div
                    className="p-3 border"
                    style={{
                      backgroundColor: previewPalette.card,
                      borderColor: previewPalette.border,
                      borderRadius: previewRadius,
                    }}
                  >
                    <p className="text-[10px] uppercase font-bold opacity-60">This Month</p>
                    <p className="text-lg font-black mt-0.5">₹12,450</p>
                    <div className="w-full h-1.5 rounded-full mt-2 overflow-hidden" style={{ backgroundColor: previewPalette.elevated }}>
                      <div className="h-full rounded-full w-2/3" style={{ backgroundColor: draft.accent }} />
                    </div>
                  </div>

                  {/* Mini Transaction Row */}
                  <div
                    className="p-2.5 border flex items-center justify-between"
                    style={{
                      backgroundColor: previewPalette.card,
                      borderColor: previewPalette.border,
                      borderRadius: previewRadius,
                    }}
                  >
                    <div>
                      <p className="text-xs font-bold">Coffee & Snacks</p>
                      <p className="text-[10px] opacity-60">Today · Food</p>
                    </div>
                    <span className="text-xs font-black">₹280</span>
                  </div>

                  {/* Mini Input & Button */}
                  <div className="flex gap-2">
                    <div
                      className="flex-1 h-8 px-2.5 flex items-center text-[11px] border opacity-75"
                      style={{
                        backgroundColor: previewPalette.input,
                        borderColor: previewPalette.border,
                        borderRadius: previewRadius,
                      }}
                    >
                      Search...
                    </div>
                    <div
                      className="h-8 px-3 flex items-center text-[11px] font-bold text-white"
                      style={{
                        backgroundColor: draft.accent,
                        borderRadius: previewRadius,
                      }}
                    >
                      Add
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-1">
                  <Button
                    type="button"
                    onClick={handleSave}
                    className="w-full h-11 rounded-xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                    style={{ backgroundColor: draft.accent }}
                  >
                    <Save className="w-4 h-4" />
                    Save Preferences
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    className="w-full h-10 rounded-xl border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-main)] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <Card className="pt-0 rounded-2xl border border-[var(--border-subtle)] shadow-xs bg-[var(--bg-card)] overflow-hidden max-w-2xl">
          <CardHeader className="bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] py-4">
            <CardTitle className="text-base sm:text-lg font-bold">Notification Preferences</CardTitle>
            <CardDescription className="text-xs text-[var(--text-secondary)]">Choose what alerts you want to receive.</CardDescription>
          </CardHeader>
          <CardContent className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm text-[var(--text-main)]">Email Alerts</p>
                <p className="text-xs text-[var(--text-secondary)]">Receive weekly expense summaries</p>
              </div>
              <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent-primary)' }} className="w-4 h-4 rounded cursor-pointer" />
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
              <div>
                <p className="font-semibold text-sm text-[var(--text-main)]">Budget Warnings</p>
                <p className="text-xs text-[var(--text-secondary)]">Get alerted when monthly spending exceeds 80%</p>
              </div>
              <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent-primary)' }} className="w-4 h-4 rounded cursor-pointer" />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
