'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import EditableText from './EditableText';
import type { PortfolioContent } from '@/lib/portfolio-types';

interface AboutEducationSectionProps {
  about: PortfolioContent['about'];
  education: PortfolioContent['education'];
  isEditing: boolean;
  onUpdateAbout: (patch: Partial<PortfolioContent['about']>) => void;
  onUpdateEducation: (patch: Partial<PortfolioContent['education']>) => void;
}

export default function AboutEducationSection({
  about,
  education,
  isEditing,
  onUpdateAbout,
  onUpdateEducation,
}: AboutEducationSectionProps) {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: About Me */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-blue-500/15 bg-[#091124]/80 p-7 sm:p-10 backdrop-blur-md"
          >
            <div>
              <p className="mb-2 text-xs font-medium tracking-wider text-blue-400">
                Profile Overview
              </p>
              <EditableText
                as="h2"
                value={about.heading}
                onChange={(val) => onUpdateAbout({ heading: val })}
                isEditing={isEditing}
                ariaLabel="About Me heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-electric-gradient"
              />

              <div className="mt-6">
                <EditableText
                  as="p"
                  multiline
                  value={about.content}
                  onChange={(val) => onUpdateAbout({ content: val })}
                  isEditing={isEditing}
                  ariaLabel="About Me content"
                  className="text-[15px] sm:text-base leading-[1.75] text-slate-300"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs sm:text-sm text-slate-400">
              <span>Digital Marketing Strategy</span>
              <span aria-hidden="true" className="text-blue-500/60">·</span>
              <span>Audience Growth</span>
              <span aria-hidden="true" className="text-blue-500/60">·</span>
              <span>Creative Content Development</span>
            </div>
          </motion.article>

          {/* Right: My Education & Training */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-blue-500/20 bg-gradient-to-b from-[#0C1730] to-[#080F20] p-7 sm:p-10"
          >
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <EditableText
                  as="h2"
                  value={education.heading}
                  onChange={(val) => onUpdateEducation({ heading: val })}
                  isEditing={isEditing}
                  ariaLabel="Education heading"
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
                />
              </div>

              <div className="space-y-5 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs font-medium text-blue-400">Program</p>
                  <EditableText
                    as="h3"
                    value={education.courseTitle}
                    onChange={(val) => onUpdateEducation({ courseTitle: val })}
                    isEditing={isEditing}
                    ariaLabel="Course title"
                    className="mt-1 font-display text-lg font-semibold text-white"
                  />
                </div>

                <div>
                  <EditableText
                    as="p"
                    value={education.instituteLabel}
                    onChange={(val) => onUpdateEducation({ instituteLabel: val })}
                    isEditing={isEditing}
                    ariaLabel="Training institute label"
                    className="text-xs font-medium text-blue-400"
                  />
                  <div className="mt-1 flex items-center gap-2 text-slate-100">
                    <Award className="h-4 w-4 shrink-0 text-sky-400" />
                    <EditableText
                      as="span"
                      value={education.instituteName}
                      onChange={(val) => onUpdateEducation({ instituteName: val })}
                      isEditing={isEditing}
                      ariaLabel="Training institute name"
                      className="text-base font-semibold text-sky-100"
                    />
                  </div>
                </div>

                <div>
                  <EditableText
                    as="p"
                    value={education.focusLabel}
                    onChange={(val) => onUpdateEducation({ focusLabel: val })}
                    isEditing={isEditing}
                    ariaLabel="Focus label"
                    className="text-xs font-medium text-blue-400"
                  />
                  <div className="mt-1">
                    <EditableText
                      as="p"
                      multiline
                      value={education.focusContent}
                      onChange={(val) => onUpdateEducation({ focusContent: val })}
                      isEditing={isEditing}
                      ariaLabel="Focus areas"
                      className="text-sm leading-relaxed text-slate-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
