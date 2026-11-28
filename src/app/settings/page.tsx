"use client";

import { useState } from "react";
import { Sliders, Mail, Key, Check } from "lucide-react";

export default function SettingsPage() {
  const [emailRecipient, setEmailRecipient] = useState("user@example.com");
  const [deliveryTime, setDeliveryTime] = useState("07:30");
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div className="border-b border-[#beb7a4]/30 dark:border-[#beb7a4]/15 pb-4">
        <h1 className="text-2xl font-bold text-[#191919] dark:text-[#f5f5f0] tracking-tight flex items-center gap-2">
          <Sliders className="w-5 h-5 text-[#191919] dark:text-[#f5f5f0]" />
          <span>Briefing Settings</span>
        </h1>
        <p className="text-xs text-[#736d62] dark:text-[#a8a29e] mt-1">
          Configure email dispatch schedules, recipients, and optional synthesis keys.
        </p>
      </div>

      {saved && (
        <div className="p-3 rounded bg-[#cbe896]/30 dark:bg-[#cbe896]/20 border border-[#cbe896] text-[#2d4013] dark:text-[#cbe896] text-xs flex items-center gap-2">
          <Check className="w-4 h-4" />
          Settings saved.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Email Settings */}
        <div className="p-4 sm:p-5 rounded border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 bg-[#fffffc] dark:bg-[#202020] space-y-4">
          <h2 className="text-sm font-semibold text-[#191919] dark:text-[#f5f5f0] flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#ff7f11]" />
            <span>Email Dispatch</span>
          </h2>

          <div>
            <label className="block text-xs font-medium text-[#524d43] dark:text-[#a8a29e] mb-1">
              Recipient Email Address
            </label>
            <input
              type="email"
              value={emailRecipient}
              onChange={(e) => setEmailRecipient(e.target.value)}
              className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-3 py-2 text-xs bg-transparent text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#524d43] dark:text-[#a8a29e] mb-1">
                Morning Delivery Time (IST)
              </label>
              <input
                type="time"
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-3 py-2 text-xs bg-[#fffffc] dark:bg-[#202020] text-[#191919] dark:text-[#f5f5f0] focus:outline-[#ff7f11]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#524d43] dark:text-[#a8a29e] mb-1">
                Timezone
              </label>
              <input
                type="text"
                disabled
                value="Asia/Kolkata (IST)"
                className="w-full bg-[#beb7a4]/15 dark:bg-[#2e2d2b] border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 rounded px-3 py-2 text-xs text-[#736d62] dark:text-[#a8a29e] font-mono"
              />
            </div>
          </div>
        </div>

        {/* AI Key Settings */}
        <div className="p-4 sm:p-5 rounded border border-[#beb7a4]/30 dark:border-[#beb7a4]/15 bg-[#fffffc] dark:bg-[#202020] space-y-3">
          <h2 className="text-sm font-semibold text-[#191919] dark:text-[#f5f5f0] flex items-center gap-2">
            <Key className="w-4 h-4 text-[#ff7f11]" />
            <span>LLM Synthesis Key</span>
          </h2>
          <p className="text-xs text-[#736d62] dark:text-[#a8a29e] leading-relaxed">
            The system looks for <code className="font-mono text-[#ff7f11]">llm-api-key</code> in your <code className="font-mono text-[#524d43] dark:text-[#d6d3d1]">.env</code> file. You can also specify an override key here:
          </p>

          <div>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              className="w-full border border-[#beb7a4]/40 dark:border-[#beb7a4]/20 rounded px-3 py-2 text-xs bg-transparent text-[#191919] dark:text-[#f5f5f0] font-mono focus:outline-[#ff7f11]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#191919] dark:bg-[#fffffc] text-[#fffffc] dark:text-[#191919] font-medium px-5 py-2 rounded text-xs hover:bg-[#333333] dark:hover:bg-[#e6e6df] transition-colors cursor-pointer"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
