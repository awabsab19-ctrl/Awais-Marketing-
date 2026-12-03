'use client';

import React, { useState } from 'react';
import {
  Bookmark,
  Edit3,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  X,
} from 'lucide-react';
import EditableText from './EditableText';
import type {
  PortfolioContent,
  SocialLink,
  SocialPlatform,
} from '@/lib/portfolio-types';

interface FooterProps {
  brandName: string;
  footer: PortfolioContent['footer'];
  isEditing: boolean;
  onUpdateCopyright: (val: string) => void;
  onUpdateSocialLinks: (links: SocialLink[]) => void;
}

const SOCIAL_ICON_MAP: Record<
  SocialPlatform,
  React.ComponentType<{ className?: string }>
> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  pinterest: Bookmark,
  whatsapp: MessageCircle,
};

export default function Footer({
  brandName,
  footer,
  isEditing,
  onUpdateCopyright,
  onUpdateSocialLinks,
}: FooterProps) {
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [draftLinks, setDraftLinks] = useState<SocialLink[]>(footer.socialLinks);

  const openSocialEditor = () => {
    setDraftLinks(footer.socialLinks);
    setIsSocialModalOpen(true);
  };

  const handleSaveSocials = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSocialLinks(draftLinks);
    setIsSocialModalOpen(false);
  };

  return (
    <footer className="border-t border-blue-500/15 bg-[#04060A] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold text-white">
              {brandName}
            </p>
            <div className="mt-1">
              <EditableText
                as="p"
                value={footer.copyright}
                onChange={onUpdateCopyright}
                isEditing={isEditing}
                ariaLabel="Footer copyright text"
                className="text-xs sm:text-sm text-slate-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {footer.socialLinks.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.platform];
              const safeUrl =
                social.url.trim().startsWith('http://') ||
                social.url.trim().startsWith('https://')
                  ? social.url.trim()
                  : `https://${social.url.trim()}`;

              return (
                <a
                  key={social.id}
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#091124] text-slate-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-600/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={openSocialEditor}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-blue-500/30 bg-[#091124] px-3 py-2 text-xs font-medium text-blue-300 whitespace-nowrap transition-colors hover:border-blue-400 hover:text-white"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit Links</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editable Social Links Modal */}
      {isSocialModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-links-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-blue-500/30 bg-[#081022] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3
                id="social-links-modal-title"
                className="font-display text-lg font-bold text-white"
              >
                Edit Social Media Links
              </h3>
              <button
                type="button"
                onClick={() => setIsSocialModalOpen(false)}
                aria-label="Close social links modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSocials} className="mt-5 space-y-4">
              {draftLinks.map((item) => (
                <div key={item.id}>
                  <label
                    htmlFor={`social-input-${item.id}`}
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    {item.label} URL
                  </label>
                  <input
                    id={`social-input-${item.id}`}
                    type="url"
                    value={item.url}
                    onChange={(e) =>
                      setDraftLinks((prev) =>
                        prev.map((link) =>
                          link.id === item.id
                            ? { ...link, url: e.target.value }
                            : link
                        )
                      )
                    }
                    placeholder={`https://${item.platform}.com/...`}
                    className="w-full rounded-xl border border-white/15 bg-[#050A16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              ))}

              <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setIsSocialModalOpen(false)}
                  className="min-h-[40px] rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Save Links
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
