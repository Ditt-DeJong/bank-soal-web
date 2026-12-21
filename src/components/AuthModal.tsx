import { useEffect, useState } from 'react';
import {
  CheckCircle,
  CloudCheck,
  EnvelopeSimple,
  SignIn,
  UserPlus,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { playClick } from '../utils/sound';

interface AuthModalProps {
  initialMode?: 'login' | 'register';
  defaultDisplayName?: string;
  onClose: () => void;
}

function mapAuthError(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau kata sandi belum cocok.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi. Cek kotak masuk atau folder spam Anda lalu klik tautan verifikasi.';
  }
  if (lower.includes('already registered')) {
    return 'Email ini sudah terdaftar. Silakan masuk lewat tab Masuk.';
  }
  if (lower.includes('password should be at least')) {
    return 'Kata sandi minimal terdiri dari 6 karakter.';
  }
  if (lower.includes('rate limit')) {
    return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
  }
  return raw;
}

export function AuthModal({
  initialMode = 'login',
  defaultDisplayName = '',
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [displayName, setDisplayName] = useState(
    defaultDisplayName && defaultDisplayName !== 'Mahasiswa' ? defaultDisplayName : '',
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg('Layanan sinkronisasi cloud belum dikonfigurasi pada aplikasi ini.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Kata sandi minimal 6 karakter.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setErrorMsg(mapAuthError(error.message));
          return;
        }
        playClick();
        onClose();
      } else {
        const trimmedName = displayName.trim() || 'Mahasiswa';
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              player_name: trimmedName,
            },
          },
        });
        if (error) {
          setErrorMsg(mapAuthError(error.message));
          return;
        }
        playClick();
        if (data.session) {
          onClose();
        } else {
          setSuccessMsg(
            `Akun dibuat untuk ${trimmedEmail}. Cek kotak masuk email Anda dan klik tautan verifikasi untuk mengaktifkan sinkronisasi lintas perangkat.`,
          );
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Masuk atau Daftar Akun Cloud"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="console-surface rounded-3xl w-full max-w-md overflow-hidden animate-pop-in shadow-2xl">
        <div className="px-5 py-4 border-b border-white/[0.08] bg-[#121319] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CloudCheck className="w-5 h-5 text-[#F59E0B]" weight="duotone" aria-hidden="true" />
            <h2 className="text-sm font-bold text-[#F4F5F8]">Akun dan Sinkronisasi Cloud</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog akun"
            className="w-11 h-11 rounded-xl bg-[#1F222D] text-[#A1A8B8] hover:text-[#F4F5F8] inline-flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <p className="text-xs text-[#A1A8B8] leading-relaxed">
            Simpan progres seluruh 800 soal dan riwayat sesi ke akun Anda agar otomatis sinkron di laptop maupun ponsel.
          </p>

          <div role="tablist" aria-label="Pilih mode autentikasi" className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#0D0E12] p-1 border border-white/10">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                playClick();
                setMode('login');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`min-h-[44px] rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'login'
                  ? 'bg-[#F4F5F8] text-[#0D0E12]'
                  : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
              }`}
            >
              <SignIn className="w-4 h-4" weight="bold" aria-hidden="true" />
              Masuk
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => {
                playClick();
                setMode('register');
                setErrorMsg(null);
                setSuccessMsg(null);
              }}
              className={`min-h-[44px] rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                mode === 'register'
                  ? 'bg-[#F4F5F8] text-[#0D0E12]'
                  : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
              }`}
            >
              <UserPlus className="w-4 h-4" weight="bold" aria-hidden="true" />
              Daftar Akun
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-1.5">
                <label htmlFor="auth-display-name" className="block text-xs font-semibold text-[#A1A8B8]">
                  Nama Panggilan
                </label>
                <input
                  id="auth-display-name"
                  type="text"
                  maxLength={24}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Contoh: Aditya"
                  className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#121319] px-3.5 py-2.5 text-sm text-[#F4F5F8] placeholder:text-[#8E95A6]"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="auth-email" className="block text-xs font-semibold text-[#A1A8B8]">
                Alamat Email
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mahasiswa@contoh.ac.id"
                className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#121319] px-3.5 py-2.5 text-sm text-[#F4F5F8] placeholder:text-[#8E95A6]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-password" className="block text-xs font-semibold text-[#A1A8B8]">
                Kata Sandi (minimal 6 karakter)
              </label>
              <input
                id="auth-password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#121319] px-3.5 py-2.5 text-sm text-[#F4F5F8] placeholder:text-[#8E95A6]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-rose-400/50 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200 flex items-start gap-2"
              >
                <WarningCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" weight="fill" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-3.5 py-2.5 text-xs text-emerald-200 flex items-start gap-2"
              >
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" weight="fill" aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[44px] rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] disabled:opacity-55 px-5 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <EnvelopeSimple className="w-4 h-4" weight="bold" aria-hidden="true" />
              {loading
                ? 'Memproses...'
                : mode === 'login'
                ? 'Masuk dan Sinkronkan'
                : 'Daftar Akun Cloud'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
