'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Bookmark,
  Palette,
  PenTool,
  Share2,
  TrendingUp,
} from 'lucide-react';
import EditableText from './EditableText';
import type { PortfolioContent, ServiceIconKey } from '@/lib/portfolio-types';

interface ServicesSectionProps {
  services: PortfolioContent['services'];
  isEditing: boolean;
  onUpdateServicesHeader: (patch: { heading?: string; subheading?: string }) => void;
  onUpdateServiceItem: (id: string, patch: { title?: string; description?: string }) => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const ICON_MAP: Record<ServiceIconKey, React.ComponentType<{ className?: string }>> = {
  share: Share2,
  bookmark: Bookmark,
  trending: TrendingUp,
  palette: Palette,
  pen: PenTool,
};

export default function ServicesSection({
  services,
  isEditing,
  onUpdateServicesHeader,
  onUpdateServiceItem,
  onSelectServiceForContact,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative border-t border-blue-500/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 text-xs font-medium tracking-wider text-blue-400">
            Core Capabilities
          </p>
          <EditableText
            as="h2"
            value={services.heading}
            onChange={(val) => onUpdateServicesHeader({ heading: val })}
            isEditing={isEditing}
            ariaLabel="Services heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance text-electric-gradient"
          />
          <div className="mt-3">
            <EditableText
              as="p"
              multiline
              value={services.subheading}
              onChange={(val) => onUpdateServicesHeader({ subheading: val })}
              isEditing={isEditing}
              ariaLabel="Services subheading"
              className="text-[15px] sm:text-base leading-relaxed text-slate-300"
            />
          </div>
        </div>

        {/* 2 + 3 Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {services.items.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Share2;
            const spanClass =
              index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const indexNumber = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${spanClass} group relative flex flex-col justify-between rounded-2xl border border-blue-500/15 bg-[#091124]/85 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/45 hover:bg-[#0C1732] hover:shadow-[0_16px_40px_rgba(15,23,42,0.7),0_0_24px_rgba(37,99,235,0.16)]`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-blue-400 transition-colors group-hover:border-blue-400/50 group-hover:bg-blue-600/25 group-hover:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {indexNumber}.
                    </span>
                  </div>

                  <EditableText
                    as="h3"
                    value={service.title}
                    onChange={(val) =>
                      onUpdateServiceItem(service.id, { title: val })
                    }
                    isEditing={isEditing}
                    ariaLabel={`${service.title} title`}
                    className="font-display text-xl font-bold tracking-tight text-white"
                  />

                  <div className="mt-3">
                    <EditableText
                      as="p"
                      multiline
                      value={service.description}
                      onChange={(val) =>
                        onUpdateServiceItem(service.id, { description: val })
                      }
                      isEditing={isEditing}
                      ariaLabel={`${service.title} description`}
                      className="text-sm sm:text-[15px] leading-relaxed text-slate-300"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForContact(service.title)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
