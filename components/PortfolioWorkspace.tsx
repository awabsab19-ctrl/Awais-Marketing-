'use client';

import React, { useEffect, useState } from 'react';
import { Check, Edit3, RotateCcw } from 'lucide-react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutEducationSection from './AboutEducationSection';
import ServicesSection from './ServicesSection';
import SkillsSection from './SkillsSection';
import PortfolioSection from './PortfolioSection';
import WhyMeSection from './WhyMeSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import { DEFAULT_PORTFOLIO_CONTENT } from '@/lib/portfolio-defaults';
import {
  clearAllStoredPortfolioData,
  loadProfilePhoto,
  loadStoredPortfolioContent,
  saveProfilePhoto,
  saveStoredPortfolioContent,
} from '@/lib/portfolio-storage';
import type {
  PortfolioContent,
  PortfolioProject,
  SocialLink,
} from '@/lib/portfolio-types';

export default function PortfolioWorkspace() {
  const [content, setContent] = useState<PortfolioContent>(
    DEFAULT_PORTFOLIO_CONTENT
  );
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedService, setSelectedService] = useState(
    DEFAULT_PORTFOLIO_CONTENT.services.items[0]?.title || 'Social Media Marketing'
  );
  const [hasHydrated, setHasHydrated] = useState(false);

  // Hydrate saved edits & profile photo asynchronously on client mount
  useEffect(() => {
    let active = true;

    async function hydrate() {
      const savedContent = loadStoredPortfolioContent();
      const photo = await loadProfilePhoto();
      if (!active) return;

      if (savedContent) {
        setContent((prev) => ({
          ...prev,
          ...savedContent,
          hero: { ...prev.hero, ...(savedContent.hero || {}) },
          about: { ...prev.about, ...(savedContent.about || {}) },
          education: { ...prev.education, ...(savedContent.education || {}) },
          services: { ...prev.services, ...(savedContent.services || {}) },
          skills: { ...prev.skills, ...(savedContent.skills || {}) },
          portfolio: { ...prev.portfolio, ...(savedContent.portfolio || {}) },
          whyMe: { ...prev.whyMe, ...(savedContent.whyMe || {}) },
          contact: { ...prev.contact, ...(savedContent.contact || {}) },
          footer: { ...prev.footer, ...(savedContent.footer || {}) },
        }));
      }

      if (photo) {
        setProfilePhoto(photo);
      }
      setHasHydrated(true);
    }

    void hydrate();

    return () => {
      active = false;
    };
  }, []);

  // Persist text & portfolio project changes
  useEffect(() => {
    if (!hasHydrated) return;
    saveStoredPortfolioContent(content);
  }, [content, hasHydrated]);

  const handleProfilePhotoChange = (dataUrl: string | null) => {
    setProfilePhoto(dataUrl);
    saveProfilePhoto(dataUrl);
  };

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetDefaults = async () => {
    await clearAllStoredPortfolioData();
    setContent(DEFAULT_PORTFOLIO_CONTENT);
    setProfilePhoto(null);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100">
      <Navbar
        brandName={content.brandName}
        primaryCtaLabel={content.hero.primaryCta}
      />

      <main>
        <HeroSection
          hero={content.hero}
          profilePhoto={profilePhoto}
          isEditing={isEditing}
          onUpdateHero={(patch) =>
            setContent((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }))
          }
          onProfilePhotoChange={handleProfilePhotoChange}
        />

        <AboutEducationSection
          about={content.about}
          education={content.education}
          isEditing={isEditing}
          onUpdateAbout={(patch) =>
            setContent((prev) => ({
              ...prev,
              about: { ...prev.about, ...patch },
            }))
          }
          onUpdateEducation={(patch) =>
            setContent((prev) => ({
              ...prev,
              education: { ...prev.education, ...patch },
            }))
          }
        />

        <ServicesSection
          services={content.services}
          isEditing={isEditing}
          onUpdateServicesHeader={(patch) =>
            setContent((prev) => ({
              ...prev,
              services: { ...prev.services, ...patch },
            }))
          }
          onUpdateServiceItem={(id, patch) =>
            setContent((prev) => ({
              ...prev,
              services: {
                ...prev.services,
                items: prev.services.items.map((item) =>
                  item.id === id ? { ...item, ...patch } : item
                ),
              },
            }))
          }
          onSelectServiceForContact={handleSelectServiceForContact}
        />

        <SkillsSection
          skills={content.skills}
          isEditing={isEditing}
          onUpdateSkillsHeader={(patch) =>
            setContent((prev) => ({
              ...prev,
              skills: { ...prev.skills, ...patch },
            }))
          }
          onUpdateSkillItem={(id, patch) =>
            setContent((prev) => ({
              ...prev,
              skills: {
                ...prev.skills,
                items: prev.skills.items.map((item) =>
                  item.id === id ? { ...item, ...patch } : item
                ),
              },
            }))
          }
        />

        <PortfolioSection
          portfolio={content.portfolio}
          isEditing={isEditing}
          onUpdateHeader={(patch) =>
            setContent((prev) => ({
              ...prev,
              portfolio: { ...prev.portfolio, ...patch },
            }))
          }
          onAddProject={(project: PortfolioProject) =>
            setContent((prev) => ({
              ...prev,
              portfolio: {
                ...prev.portfolio,
                projects: [project, ...prev.portfolio.projects],
              },
            }))
          }
          onUpdateProject={(id, patch) =>
            setContent((prev) => ({
              ...prev,
              portfolio: {
                ...prev.portfolio,
                projects: prev.portfolio.projects.map((p) =>
                  p.id === id ? { ...p, ...patch } : p
                ),
              },
            }))
          }
          onDeleteProject={(id) =>
            setContent((prev) => ({
              ...prev,
              portfolio: {
                ...prev.portfolio,
                projects: prev.portfolio.projects.filter((p) => p.id !== id),
              },
            }))
          }
        />

        <WhyMeSection
          whyMe={content.whyMe}
          isEditing={isEditing}
          onUpdateHeader={(patch) =>
            setContent((prev) => ({
              ...prev,
              whyMe: { ...prev.whyMe, ...patch },
            }))
          }
          onUpdateItem={(id, patch) =>
            setContent((prev) => ({
              ...prev,
              whyMe: {
                ...prev.whyMe,
                items: prev.whyMe.items.map((item) =>
                  item.id === id ? { ...item, ...patch } : item
                ),
              },
            }))
          }
        />

        <ContactSection
          contact={content.contact}
          serviceTitles={content.services.items.map((s) => s.title)}
          selectedService={selectedService}
          onSelectService={setSelectedService}
          isEditing={isEditing}
          onUpdateContact={(patch) =>
            setContent((prev) => ({
              ...prev,
              contact: { ...prev.contact, ...patch },
            }))
          }
        />
      </main>

      <Footer
        brandName={content.brandName}
        footer={content.footer}
        isEditing={isEditing}
        onUpdateCopyright={(copyright) =>
          setContent((prev) => ({
            ...prev,
            footer: { ...prev.footer, copyright },
          }))
        }
        onUpdateSocialLinks={(socialLinks: SocialLink[]) =>
          setContent((prev) => ({
            ...prev,
            footer: { ...prev.footer, socialLinks },
          }))
        }
      />

      {/* Compact Floating Portfolio Customization Control */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        {isEditing && (
          <button
            type="button"
            onClick={handleResetDefaults}
            title="Reset all text and photos to default"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-[#091124]/95 px-3.5 text-xs font-medium text-slate-300 backdrop-blur-md shadow-lg transition-colors hover:border-red-400/50 hover:text-red-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsEditing((prev) => !prev)}
          aria-pressed={isEditing}
          className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold whitespace-nowrap backdrop-blur-md shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
            isEditing
              ? 'bg-blue-600 text-white shadow-[0_0_24px_rgba(37,99,235,0.5)] hover:bg-blue-500'
              : 'border border-blue-500/35 bg-[#091124]/95 text-slate-200 hover:border-blue-400 hover:text-white'
          }`}
        >
          {isEditing ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Done Editing</span>
            </>
          ) : (
            <>
              <Edit3 className="h-3.5 w-3.5 text-blue-400" />
              <span>Edit Text</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
