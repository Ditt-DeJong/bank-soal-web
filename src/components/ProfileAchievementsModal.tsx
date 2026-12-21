import { useEffect, useState } from 'react';
import {
  ArrowsClockwise,
  CloudCheck,
  CloudSlash,
  SignIn,
  SignOut,
  User,
  X,
} from '@phosphor-icons/react';
import type { GameProfileState } from '../utils/gamification';
import type { CloudSyncStatus } from './GameHud';

interface ProfileAchievementsModalProps {
  profile: GameProfileState;
  totalAnswered: number;
  totalQuestions: number;
  overallAccuracy: number;
  userEmail: string | null;
  syncStatus: CloudSyncStatus;
  syncError: string | null;
  onUpdateProfile: (patch: Partial<GameProfileState>) => void;
  onOpenAuth: () => void;
  onSyncNow: () => void;
  onSignOut: () => void;
  onClose: () => void;
}

export function ProfileAchievementsModal({
  profile,
  totalAnswered,
  totalQuestions,
  overallAccuracy,
  userEmail,
  syncStatus,
  syncError,
  onUpdateProfile,
  onOpenAuth,
  onSyncNow,
  onSignOut,
  onClose,
}: ProfileAchievementsModalProps) {
  const [nameInput, setNameInput] = useState(profile.playerName);
  const [nameSaved, setNameSaved] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const saveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) {
      onUpdateProfile({ playerName: trimmed });
      setNameSaved(true);
      window.setTimeout(() => setNameSaved(false), 1800);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Profil dan Sinkronisasi Akun"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="console-surface rounded-3xl w-full max-w-xl max-h-[88dvh] flex flex-col overflow-hidden animate-pop-in shadow-2xl">
        {/* Header Modal */}
        <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] bg-[#121319] flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#F4F5F8]">
            <User className="w-4 h-4 text-[#F59E0B]" weight="duotone" aria-hidden="true" />
            <span>Profil &amp; Sinkronisasi Akun</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-11 h-11 rounded-xl bg-[#1F222D] text-[#A1A8B8] hover:text-[#F4F5F8] inline-flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Isi Modal */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div className="rounded-2xl border border-white/[0.08] bg-[#121319] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/art/avatar.jpg"
                alt={profile.playerName}
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-white/20 shrink-0"
              />
              <div>
                <div className="text-xs font-mono text-[#A1A8B8]">Mahasiswa</div>
                <div className="text-lg font-bold text-[#F4F5F8]">{profile.playerName}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="px-3.5 py-2 rounded-xl bg-[#161820] border border-white/[0.08] text-center">
                <div className="text-[#F4F5F8] font-bold text-sm tabular-nums">
                  {totalAnswered}/{totalQuestions}
                </div>
                <div className="text-[#A1A8B8] text-[10px]">Soal Tuntas</div>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#161820] border border-white/[0.08] text-center">
                <div className="text-[#F4F5F8] font-bold text-sm tabular-nums">
                  {totalAnswered > 0 ? `${overallAccuracy}%` : '-'}
                </div>
                <div className="text-[#A1A8B8] text-[10px]">Akurasi</div>
              </div>
            </div>
          </div>

          {/* Kartu Akun dan Sinkronisasi Cloud */}
          <div className="rounded-2xl border border-white/10 bg-[#121319] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {userEmail ? (
                  syncStatus === 'error' ? (
                    <CloudSlash className="w-5 h-5 text-rose-400" weight="duotone" aria-hidden="true" />
                  ) : (
                    <CloudCheck className="w-5 h-5 text-emerald-400" weight="duotone" aria-hidden="true" />
                  )
                ) : (
                  <CloudSlash className="w-5 h-5 text-[#A1A8B8]" weight="duotone" aria-hidden="true" />
                )}
                <span className="text-sm font-bold text-[#F4F5F8]">
                  {userEmail ? 'Akun Cloud Aktif' : 'Mode Tamu (Penyimpanan Lokal)'}
                </span>
              </div>
              {userEmail && (
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold ${
                    syncStatus === 'error'
                      ? 'bg-rose-500/15 text-rose-200 border border-rose-400/40'
                      : syncStatus === 'syncing'
                      ? 'bg-amber-400/15 text-[#FCD34D] border border-amber-400/40'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/40'
                  }`}
                >
                  {syncStatus === 'syncing'
                    ? 'Menyinkronkan...'
                    : syncStatus === 'error'
                    ? 'Gagal Sinkron'
                    : 'Tersinkron'}
                </span>
              )}
            </div>

            {userEmail ? (
              <div className="space-y-3">
                <p className="text-xs text-[#A1A8B8] leading-relaxed">
                  Masuk sebagai <strong className="text-[#F4F5F8]">{userEmail}</strong>. Progres seluruh {totalQuestions} soal dan riwayat sesi disinkronkan lintas perangkat.
                </p>
                {syncError && (
                  <p className="text-xs text-rose-300">Detail kendala: {syncError}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={syncStatus === 'syncing'}
                    onClick={onSyncNow}
                    className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#1F222D] hover:bg-[#2A2E3C] border border-white/15 px-4 py-2 text-xs font-bold text-[#F4F5F8] disabled:opacity-50"
                  >
                    <ArrowsClockwise
                      className={`w-4 h-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
                      weight="bold"
                      aria-hidden="true"
                    />
                    Sinkronkan Sekarang
                  </button>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/10 hover:bg-rose-500/20 px-4 py-2 text-xs font-bold text-rose-200"
                  >
                    <SignOut className="w-4 h-4" weight="bold" aria-hidden="true" />
                    Keluar Akun
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#A1A8B8] leading-relaxed">
                  Saat ini progres hanya tersimpan di browser perangkat ini. Masuk atau daftar akun gratis untuk membawa progres Anda ke HP maupun laptop.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAuth();
                  }}
                  className="min-h-[44px] shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] px-4 py-2 text-xs font-extrabold transition-colors"
                >
                  <SignIn className="w-4 h-4" weight="bold" aria-hidden="true" />
                  Masuk atau Daftar
                </button>
              </div>
            )}
          </div>

          <form onSubmit={saveName} className="space-y-2">
            <label htmlFor="profile-name-input" className="block text-xs font-semibold text-[#A1A8B8]">
              Nama Pengguna
            </label>
            <div className="flex gap-2">
              <input
                id="profile-name-input"
                type="text"
                maxLength={24}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Masukkan nama..."
                className="flex-1 min-h-[44px] rounded-xl border border-white/15 bg-[#121319] px-3.5 py-2.5 text-sm text-[#F4F5F8] placeholder:text-[#8E95A6]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F4F5F8] text-[#0D0E12] hover:bg-zinc-200 text-xs font-bold"
              >
                {nameSaved ? 'Tersimpan' : 'Simpan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
