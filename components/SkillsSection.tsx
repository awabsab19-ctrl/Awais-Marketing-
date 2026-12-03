'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  FileText,
  Layers,
  Megaphone,
  Search,
  Target,
} from 'lucide-react';
import EditableText from './EditableText';
import type { PortfolioContent, SkillIconKey } from '@/lib/portfolio-types';

interface SkillsSectionProps {
  skills: PortfolioContent['skills'];
  isEditing: boolean;
  onUpdateSkillsHeader: (patch: { heading?: string; subheading?: string }) => void;
  onUpdateSkillItem: (id: string, patch: { title?: string; detail?: string }) => void;
}

const SKILL_ICONS: Record<SkillIconKey, React.ComponentType<{ className?: string }>> = {
  megaphone: Megaphone,
  search: Search,
  target: Target,
  layers: Layers,
  filetext: FileText,
  compass: Compass,
};

export default function SkillsSection({
  skills,
  isEditing,
  onUpdateSkillsHeader,
  onUpdateSkillItem,
}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="relative border-t border-blue-500/10 bg-[#070C18]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-medium tracking-wider text-blue-400">
            Expertise & Toolkit
          </p>
          <EditableText
            as="h2"
            value={skills.heading}
            onChange={(val) => onUpdateSkillsHeader({ heading: val })}
            isEditing={isEditing}
            ariaLabel="Skills heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-electric-gradient"
          />
          <div className="mt-3">
            <EditableText
              as="p"
              multiline
              value={skills.subheading}
              onChange={(val) => onUpdateSkillsHeader({ subheading: val })}
              isEditing={isEditing}
              ariaLabel="Skills subheading"
              className="text-[15px] sm:text-base leading-relaxed text-slate-300"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.items.map((skill, index) => {
            const Icon = SKILL_ICONS[skill.icon] || Compass;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex items-start gap-4 rounded-2xl border border-blue-500/15 bg-[#091124] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/45 hover:shadow-[0_0_24px_rgba(37,99,235,0.14)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400 transition-colors group-hover:bg-blue-600/25 group-hover:text-sky-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <EditableText
                    as="h3"
                    value={skill.title}
                    onChange={(val) =>
                      onUpdateSkillItem(skill.id, { title: val })
                    }
                    isEditing={isEditing}
                    ariaLabel={`${skill.title} skill title`}
                    className="font-display text-base font-bold text-white"
                  />
                  <div className="mt-1.5">
                    <EditableText
                      as="p"
                      multiline
                      value={skill.detail}
                      onChange={(val) =>
                        onUpdateSkillItem(skill.id, { detail: val })
                      }
                      isEditing={isEditing}
                      ariaLabel={`${skill.title} detail`}
                      className="text-sm leading-relaxed text-slate-400"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
