'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import EditableText from './EditableText';
import type { PortfolioContent } from '@/lib/portfolio-types';

interface WhyMeSectionProps {
  whyMe: PortfolioContent['whyMe'];
  isEditing: boolean;
  onUpdateHeader: (patch: { heading?: string; subheading?: string }) => void;
  onUpdateItem: (id: string, patch: { title?: string; description?: string }) => void;
}

export default function WhyMeSection({
  whyMe,
  isEditing,
  onUpdateHeader,
  onUpdateItem,
}: WhyMeSectionProps) {
  return (
    <section
      id="why-me"
      className="relative border-t border-blue-500/10 bg-[#070C18]/75 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-5">
            <p className="mb-2 text-xs font-medium tracking-wider text-blue-400">
              Client Value Promise
            </p>
            <EditableText
              as="h2"
              value={whyMe.heading}
              onChange={(val) => onUpdateHeader({ heading: val })}
              isEditing={isEditing}
              ariaLabel="Why Work With Me heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance text-electric-gradient"
            />
            <div className="mt-4">
              <EditableText
                as="p"
                multiline
                value={whyMe.subheading}
                onChange={(val) => onUpdateHeader({ subheading: val })}
                isEditing={isEditing}
                ariaLabel="Why Work With Me subheading"
                className="text-[15px] sm:text-base leading-relaxed text-slate-300"
              />
            </div>

            <div className="mt-8 rounded-2xl border border-blue-500/20 bg-[#091124] p-6">
              <p className="font-display text-sm font-semibold text-white">
                Focused on Sustainable Brand Growth
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Every design, caption, and campaign is crafted to attract the
                right audience and strengthen long-term trust in your business.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500"
              >
                Start a Conversation
              </a>
            </div>
          </div>

          {/* Right Editorial Numbered List */}
          <div className="lg:col-span-7 space-y-4">
            {whyMe.items.map((reason, index) => (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 rounded-2xl border border-blue-500/15 bg-[#091124]/85 p-5 sm:p-6 transition-colors hover:border-blue-400/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <EditableText
                      as="h3"
                      value={reason.title}
                      onChange={(val) =>
                        onUpdateItem(reason.id, { title: val })
                      }
                      isEditing={isEditing}
                      ariaLabel={`${reason.title} heading`}
                      className="font-display text-base sm:text-lg font-bold text-white"
                    />
                    <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <EditableText
                      as="p"
                      multiline
                      value={reason.description}
                      onChange={(val) =>
                        onUpdateItem(reason.id, { description: val })
                      }
                      isEditing={isEditing}
                      ariaLabel={`${reason.title} description`}
                      className="text-sm leading-relaxed text-slate-300"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
