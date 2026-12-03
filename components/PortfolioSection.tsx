'use client';

import React, { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Edit3,
  ExternalLink,
  FileText,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import EditableText from './EditableText';
import { PORTFOLIO_CATEGORIES } from '@/lib/portfolio-defaults';
import { processImageFile } from '@/lib/portfolio-storage';
import type {
  PortfolioCategory,
  PortfolioContent,
  PortfolioProject,
} from '@/lib/portfolio-types';

interface PortfolioSectionProps {
  portfolio: PortfolioContent['portfolio'];
  isEditing: boolean;
  onUpdateHeader: (patch: { heading?: string; subheading?: string }) => void;
  onAddProject: (project: PortfolioProject) => void;
  onUpdateProject: (id: string, patch: Partial<PortfolioProject>) => void;
  onDeleteProject: (id: string) => void;
}

type FilterOption = 'All' | PortfolioCategory;

export default function PortfolioSection({
  portfolio,
  isEditing,
  onUpdateHeader,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [lightboxProject, setLightboxProject] =
    useState<PortfolioProject | null>(null);
  const [modalMode, setModalMode] = useState<'add' | 'edit' | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state for add/edit modal
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<PortfolioCategory>(
    'Social Media Designs'
  );
  const [formContext, setFormContext] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formImageUrl, setFormImageUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const modalFileRef = useRef<HTMLInputElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return portfolio.projects;
    return portfolio.projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, portfolio.projects]);

  const openAddModal = () => {
    setModalMode('add');
    setEditingId(null);
    setFormTitle('');
    setFormCategory(
      activeFilter === 'All' ? 'Social Media Designs' : activeFilter
    );
    setFormContext('');
    setFormDescription('');
    setFormExcerpt('');
    setFormImageUrl(null);
    setFormError(null);
  };

  const openEditModal = (project: PortfolioProject) => {
    setModalMode('edit');
    setEditingId(project.id);
    setFormTitle(project.title);
    setFormCategory(project.category);
    setFormContext(project.clientOrContext);
    setFormDescription(project.description);
    setFormExcerpt(project.sampleExcerpt || '');
    setFormImageUrl(project.imageUrl);
    setFormError(null);
  };

  const closeModal = () => {
    setModalMode(null);
    setEditingId(null);
    setFormError(null);
  };

  const handleModalImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setFormError(null);
    setIsProcessingImage(true);
    try {
      const dataUrl = await processImageFile(file, 1280, 0.85);
      setFormImageUrl(dataUrl);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to load image.'
      );
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setFormError('Please enter a project title.');
      return;
    }
    if (!formDescription.trim()) {
      setFormError('Please enter a short project description.');
      return;
    }

    if (modalMode === 'add') {
      const newProject: PortfolioProject = {
        id: `proj-${Date.now()}`,
        title: formTitle.trim(),
        category: formCategory,
        clientOrContext: formContext.trim() || 'Featured Project',
        description: formDescription.trim(),
        imageUrl: formImageUrl,
        sampleExcerpt: formExcerpt.trim() || undefined,
      };
      onAddProject(newProject);
    } else if (modalMode === 'edit' && editingId) {
      onUpdateProject(editingId, {
        title: formTitle.trim(),
        category: formCategory,
        clientOrContext: formContext.trim() || 'Featured Project',
        description: formDescription.trim(),
        imageUrl: formImageUrl,
        sampleExcerpt: formExcerpt.trim() || undefined,
      });
    }

    closeModal();
  };

  const filterTabs: FilterOption[] = ['All', ...PORTFOLIO_CATEGORIES];

  return (
    <section
      id="portfolio"
      className="relative border-t border-blue-500/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-medium tracking-wider text-blue-400">
              Selected Work & Uploads
            </p>
            <EditableText
              as="h2"
              value={portfolio.heading}
              onChange={(val) => onUpdateHeader({ heading: val })}
              isEditing={isEditing}
              ariaLabel="Portfolio heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-electric-gradient"
            />
            <div className="mt-3">
              <EditableText
                as="p"
                multiline
                value={portfolio.subheading}
                onChange={(val) => onUpdateHeader({ subheading: val })}
                isEditing={isEditing}
                ariaLabel="Portfolio subheading"
                className="text-[15px] sm:text-base leading-relaxed text-slate-300"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(37,99,235,0.35)] transition-all hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 md:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Upload Project</span>
          </button>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'bg-blue-600 text-white shadow-[0_0_16px_rgba(37,99,235,0.35)]'
                    : 'bg-[#091124] text-slate-300 border border-white/10 hover:border-blue-500/35 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-blue-500/30 bg-[#091124]/60 px-6 py-16 text-center">
            <ImagePlus className="mb-3 h-8 w-8 text-blue-400" />
            <h3 className="font-display text-lg font-semibold text-white">
              No projects in {activeFilter} yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-400">
              Upload your {activeFilter.toLowerCase()} images and descriptions to
              showcase them here.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500"
            >
              <Plus className="h-4 w-4" />
              <span>Add {activeFilter}</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-blue-500/15 bg-[#091124]/90 transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/45 hover:shadow-[0_18px_42px_rgba(2,6,23,0.8),0_0_24px_rgba(37,99,235,0.16)]"
              >
                {/* 4:3 Visual Frame or Editorial Copy Preview */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060B18] border-b border-white/10">
                  {project.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Preview ${project.title}`}
                      className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Preview ${project.title}`}
                      className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.22),transparent_65%),#070F22] p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <div className="flex items-center justify-between text-xs text-blue-400">
                        <span className="font-medium">{project.category}</span>
                        <FileText className="h-4 w-4" />
                      </div>
                      <p className="line-clamp-4 font-display text-sm sm:text-base font-semibold leading-relaxed text-slate-100">
                        {project.sampleExcerpt || project.description}
                      </p>
                      <span className="text-xs font-medium text-sky-400">
                        Click to read sample
                      </span>
                    </button>
                  )}

                  {/* Quick Edit / Preview Actions on Hover */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => openEditModal(project)}
                      aria-label={`Edit ${project.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Expand ${project.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Zero-pill unboxed metadata with dot separator */}
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-blue-400">
                      <span className="font-medium">{project.category}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-400">
                        {project.clientOrContext}
                      </span>
                    </div>

                    <EditableText
                      as="h3"
                      value={project.title}
                      onChange={(val) =>
                        onUpdateProject(project.id, { title: val })
                      }
                      isEditing={isEditing}
                      ariaLabel={`${project.title} title`}
                      className="font-display text-lg font-bold tracking-tight text-white"
                    />

                    <div className="mt-2.5">
                      <EditableText
                        as="p"
                        multiline
                        value={project.description}
                        onChange={(val) =>
                          onUpdateProject(project.id, { description: val })
                        }
                        isEditing={isEditing}
                        ariaLabel={`${project.title} description`}
                        className="text-sm leading-relaxed text-slate-300"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => openEditModal(project)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-blue-400"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>Replace Image / Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteProject(project.id)}
                      aria-label={`Delete ${project.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-500/15 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Project Modal */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-blue-500/30 bg-[#081022] p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3
                id="project-modal-title"
                className="font-display text-xl font-bold text-white"
              >
                {modalMode === 'add' ? 'Upload Portfolio Project' : 'Edit Project'}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="mt-5 space-y-4">
              {/* Image Upload Slot */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Project Visual (Optional for Content Writing Samples)
                </label>
                {formImageUrl ? (
                  <div className="relative overflow-hidden rounded-xl border border-blue-500/25 bg-[#05070B]">
                    <div className="relative h-44 w-full">
                      <Image
                        src={formImageUrl}
                        alt="Project preview"
                        fill
                        sizes="(max-width: 640px) 100vw, 512px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 bg-[#070E1E] px-3 py-2">
                      <button
                        type="button"
                        onClick={() => modalFileRef.current?.click()}
                        className="text-xs font-semibold text-blue-400 hover:text-sky-300"
                      >
                        Change Image
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormImageUrl(null)}
                        className="text-xs font-medium text-red-400 hover:text-red-300"
                      >
                        Remove Image
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => modalFileRef.current?.click()}
                    disabled={isProcessingImage}
                    className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-blue-500/35 bg-[#060C1A] px-4 py-6 text-center transition-colors hover:border-blue-400 hover:bg-[#0A152C]"
                  >
                    <Upload className="mb-2 h-6 w-6 text-blue-400" />
                    <span className="text-sm font-medium text-slate-200">
                      {isProcessingImage
                        ? 'Processing image...'
                        : 'Choose an image from your device'}
                    </span>
                    <span className="mt-1 text-xs text-slate-400">
                      PNG, JPG, or WebP — Social posts, pins, or Canva designs
                    </span>
                  </button>
                )}

                <input
                  ref={modalFileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    handleModalImageUpload(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="proj-title"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Project Title
                </label>
                <input
                  id="proj-title"
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g., Luxury Skincare Pinterest Pin Series"
                  className="w-full rounded-xl border border-white/15 bg-[#050A16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="proj-category"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Category
                  </label>
                  <select
                    id="proj-category"
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as PortfolioCategory)
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#050A16] px-3.5 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
                  >
                    {PORTFOLIO_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="proj-context"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Campaign / Client Context
                  </label>
                  <input
                    id="proj-context"
                    type="text"
                    value={formContext}
                    onChange={(e) => setFormContext(e.target.value)}
                    placeholder="e.g., Organic Traffic Growth"
                    className="w-full rounded-xl border border-white/15 bg-[#050A16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="proj-desc"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Description
                </label>
                <textarea
                  id="proj-desc"
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe the marketing strategy, design goals, or deliverables..."
                  className="w-full rounded-xl border border-white/15 bg-[#050A16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              {formCategory === 'Content Writing Samples' && (
                <div>
                  <label
                    htmlFor="proj-excerpt"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Writing Sample Excerpt (Optional)
                  </label>
                  <textarea
                    id="proj-excerpt"
                    rows={3}
                    value={formExcerpt}
                    onChange={(e) => setFormExcerpt(e.target.value)}
                    placeholder="Paste a featured caption, headline, or copywriting snippet..."
                    className="w-full rounded-xl border border-white/15 bg-[#050A16] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              )}

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="min-h-[40px] rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)] transition-colors hover:bg-blue-500"
                >
                  {modalMode === 'add' ? 'Save Project' : 'Update Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Viewer */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-blue-500/25 bg-[#081022] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxProject(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/75 text-white transition-colors hover:bg-blue-600"
            >
              <X className="h-5 w-5" />
            </button>

            {lightboxProject.imageUrl && (
              <div className="relative h-[50vh] w-full bg-[#04070E]">
                <Image
                  src={lightboxProject.imageUrl}
                  alt={lightboxProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="mb-2 flex items-center gap-2 text-xs text-blue-400">
                <span className="font-medium">{lightboxProject.category}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-400">
                  {lightboxProject.clientOrContext}
                </span>
              </div>

              <h3
                id="lightbox-title"
                className="font-display text-2xl font-bold text-white"
              >
                {lightboxProject.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                {lightboxProject.description}
              </p>

              {lightboxProject.sampleExcerpt && (
                <blockquote className="mt-5 rounded-xl border border-blue-500/20 bg-[#050B18] p-5 text-sm sm:text-base italic leading-relaxed text-sky-100">
                  {lightboxProject.sampleExcerpt}
                </blockquote>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const target = lightboxProject;
                    setLightboxProject(null);
                    openEditModal(target);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-blue-500/35 bg-blue-600/15 px-4 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-600 hover:text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit or Replace Image</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  className="min-h-[40px] rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
