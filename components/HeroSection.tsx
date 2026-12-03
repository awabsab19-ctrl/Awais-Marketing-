'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, Camera, Trash2, Upload } from 'lucide-react';
import EditableText from './EditableText';
import type { PortfolioContent } from '@/lib/portfolio-types';
import { processImageFile } from '@/lib/portfolio-storage';

interface HeroSectionProps {
  hero: PortfolioContent['hero'];
  profilePhoto: string | null;
  isEditing: boolean;
  onUpdateHero: (patch: Partial<PortfolioContent['hero']>) => void;
  onProfilePhotoChange: (dataUrl: string | null) => void;
}

const HERO_STRIPS = [
  {
    label: '01 / Social Media',
    value: 'Audience Engagement & Brand Growth',
  },
  {
    label: '02 / Pinterest SEO',
    value: 'Organic Search & Traffic Strategy',
  },
  {
    label: '03 / Affiliate Marketing',
    value: 'Targeted Promotion & Conversion',
  },
  {
    label: '04 / Canva & Copy',
    value: 'Creative Visuals & Persuasive Copy',
  },
];

export default function HeroSection({
  hero,
  profilePhoto,
  isEditing,
  onUpdateHero,
  onProfilePhotoChange,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    setIsProcessing(true);
    try {
      const processed = await processImageFile(file, 960, 0.88);
      onProfilePhotoChange(processed);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to process image.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-blue-500/15 bg-[#05070B] bg-obsidian-grid"
    >
      {/* Ambient midnight cobalt radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-10%] h-[520px] w-[520px] rounded-full bg-blue-600/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="mb-4 w-full">
              <EditableText
                as="p"
                value={hero.welcomeMessage}
                onChange={(val) => onUpdateHero({ welcomeMessage: val })}
                isEditing={isEditing}
                ariaLabel="Welcome message"
                className="text-sm sm:text-base font-medium tracking-wide text-blue-400"
              />
            </div>

            <div className="mb-4 w-full">
              {isEditing ? (
                <EditableText
                  as="h1"
                  value={hero.headline}
                  onChange={(val) => onUpdateHero({ headline: val })}
                  isEditing={isEditing}
                  ariaLabel="Main heading"
                  inputClassName="text-2xl sm:text-3xl font-bold font-display"
                />
              ) : (
                <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.65rem)] font-extrabold leading-[1.12] tracking-tight text-balance text-electric-gradient">
                  {hero.headline}
                </h1>
              )}
            </div>

            <div className="mb-5 w-full">
              <EditableText
                as="p"
                value={hero.professionalTitle}
                onChange={(val) => onUpdateHero({ professionalTitle: val })}
                isEditing={isEditing}
                ariaLabel="Professional title"
                className="text-base sm:text-lg font-medium text-sky-200/90 leading-snug"
              />
            </div>

            <div className="mb-8 w-full max-w-xl">
              <EditableText
                as="p"
                multiline
                value={hero.introduction}
                onChange={(val) => onUpdateHero({ introduction: val })}
                isEditing={isEditing}
                ariaLabel="Hero introduction"
                className="text-[15px] sm:text-base leading-[1.7] text-slate-300"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all duration-150 hover:from-blue-500 hover:to-sky-500 hover:shadow-[0_0_36px_rgba(59,130,246,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>{hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-500/30 bg-[#091124]/85 px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 backdrop-blur-md transition-all duration-150 hover:border-blue-400/60 hover:bg-[#0D1A36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editable Real Profile Photo Frame (No Fake Face) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
              className="relative flex flex-col items-center"
            >
              {/* Outer glowing halo ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-600/45 via-sky-400/20 to-blue-700/40 blur-xl opacity-80"
              />

              {/* Portrait Frame */}
              <div
                className={`relative h-72 w-72 sm:h-84 sm:w-84 lg:h-[360px] lg:w-[360px] rounded-full p-1.5 transition-all duration-200 ${
                  isDragging
                    ? 'bg-gradient-to-tr from-sky-400 via-blue-500 to-blue-600 shadow-[0_0_55px_rgba(56,189,248,0.65)] scale-[1.01]'
                    : 'bg-gradient-to-tr from-blue-600 via-sky-400/80 to-blue-900 shadow-[0_0_45px_rgba(37,99,235,0.4)]'
                }`}
              >
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#070E1F] border border-white/10">
                  {profilePhoto ? (
                    <>
                      <Image
                        src={profilePhoto}
                        alt="Muhammad Awais Awan — Digital Marketing Specialist"
                        fill
                        sizes="(max-width: 640px) 288px, (max-width: 1024px) 336px, 360px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      {/* Subtle hover overlay for changing photo */}
                      <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-6 opacity-0 transition-opacity duration-200 hover:opacity-100 focus-within:opacity-100">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shadow-md transition-colors hover:bg-blue-500"
                          >
                            <Camera className="h-3.5 w-3.5" />
                            <span>Change Photo</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onProfilePhotoChange(null)}
                            aria-label="Remove profile photo"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 bg-black/70 px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:bg-red-600/80 hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Clean editorial monogram frame when no personal photo is uploaded yet */
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.22),transparent_65%),#070E1F]">
                      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-blue-400/35 bg-blue-600/10 shadow-[inset_0_0_24px_rgba(37,99,235,0.2)]">
                        <span className="font-display text-3xl font-extrabold tracking-tight text-electric-gradient">
                          MA
                        </span>
                      </div>
                      <p className="font-display text-sm font-semibold text-slate-100">
                        Your Portrait Frame
                      </p>
                      <p className="mt-1 max-w-[210px] text-xs leading-relaxed text-slate-400">
                        Upload your real photo or drag and drop an image here
                      </p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isProcessing}
                        className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-60"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>{isProcessing ? 'Processing...' : 'Upload Photo'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Persistent accessible upload button below frame when photo is set */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {profilePhoto && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-500/30 bg-[#091124] px-3.5 py-2 text-xs font-medium text-blue-300 whitespace-nowrap transition-colors hover:border-blue-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>{isProcessing ? 'Updating...' : 'Update Profile Photo'}</span>
                  </button>
                )}
              </div>

              {uploadError && (
                <p role="alert" className="mt-2 text-xs text-red-400">
                  {uploadError}
                </p>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Upload profile picture"
                onChange={(e) => {
                  handleFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Focus Strip Below Hero Split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-blue-500/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STRIPS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-mono text-xs text-blue-400 tabular-nums">
                {item.label}
              </span>
              <span className="text-sm font-medium text-slate-200">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
