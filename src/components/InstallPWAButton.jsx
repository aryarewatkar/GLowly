import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';

function isIosDevice() {
  if (typeof navigator === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

function isStandaloneMode() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

export default function InstallPWAButton({ variant = 'button' }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(isStandaloneMode);
  const [showIosHint, setShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const isIos = isIosDevice();

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowIosHint(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled || dismissed) return null;
  if (!deferredPrompt && !isIos) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
      return;
    }

    if (isIos) {
      setShowIosHint((prev) => !prev);
    }
  };

  if (variant === 'card') {
    return (
      <div className="bg-white rounded-2xl border border-purple-100 p-4 flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#1F1A2E]">Install Glowly</p>
            <p className="text-xs text-[#6E687E] truncate">
              {showIosHint
                ? 'Tap Share → Add to Home Screen'
                : 'Add to your home screen for quick daily check-ins'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex items-center gap-1.5 bg-[#7B4CE2] hover:bg-[#6535CC] text-white text-xs font-semibold px-3.5 py-2 min-h-[40px] rounded-xl transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isIos ? 'How to' : 'Install'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss install prompt"
            className="p-2 rounded-xl text-[#6E687E] hover:bg-[#F6F2FF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={handleInstallClick}
        className="w-full flex items-center justify-center gap-2 bg-[#EAE0FF] hover:bg-[#7B4CE2] text-[#7B4CE2] hover:text-white font-semibold py-3.5 min-h-[44px] rounded-2xl transition-colors cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Install Glowly</span>
      </button>
      {showIosHint && (
        <p className="text-center text-xs font-medium text-[#6E687E]">
          Tap <span className="font-semibold text-[#7B4CE2]">Share</span> →{' '}
          <span className="font-semibold text-[#7B4CE2]">Add to Home Screen</span>
        </p>
      )}
    </div>
  );
}
