import React, { useState, useEffect, Suspense, lazy } from 'react';
import { PageId, Language, SocialPost, EventItem, GalleryItem } from './types';
import { useCMS } from './services/cmsStore';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CTASection } from './components/layout/CTASection';
import { RegistrationModal } from './components/forms/RegistrationModal';
import { WalkthroughView } from './components/walkthrough/WalkthroughView';
import { CampusScene } from './components/walkthrough/CampusScene';

// Home Section Components (the Home page has exactly 5 sections)
import { Hero } from './components/home/Hero';
import { RecentWorkSection } from './components/home/RecentWorkSection';
import { PillarsSection } from './components/home/PillarsSection';
import { TestimonialsSection } from './components/home/TestimonialsSection';

// Page Views
import { AboutView } from './components/about/AboutView';
import { WhatWeDoView } from './components/what-we-do/WhatWeDoView';
import { ProgrammesView } from './components/programmes/ProgrammesView';
import { EventsView } from './components/events/EventsView';
import { GalleryView } from './components/gallery/GalleryView';
import { ImpactView } from './components/impact/ImpactView';
import { MembershipView } from './components/membership/MembershipView';
import { NewsView } from './components/news/NewsView';
import { ContactView } from './components/contact/ContactView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { NewsArticleView } from './components/news/NewsArticleView';
import { SkillTopicsView } from './components/what-we-do/SkillTopicsView';
import { DacView } from './components/what-we-do/DacView';
import { MemberJourneyView } from './components/what-we-do/MemberJourneyView';
import { AadiSparshView } from './components/ourwork/AadiSparshView';
import { YouthShivirView } from './components/ourwork/YouthShivirView';
import { EventServicesView } from './components/eventservices/EventServicesView';
import { VideosView } from './components/media/VideosView';
import { SocialFeedView } from './components/media/SocialFeedView';

// Admin Live Customization Overlays
import { AdminLiveBar } from './components/admin/AdminLiveBar';
import { InPageSectionEditorModal, QuickEditorSection } from './components/admin/InPageSectionEditorModal';
import { CheckCircle2, X } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  // Extra URL segment, e.g. the article id in #news/<id>
  const [currentParam, setCurrentParam] = useState<string>('');
  const [lang, setLang] = useState<Language>('en');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [cameFromCampus, setCameFromCampus] = useState(false);

  const handleCampusNavigate = (page: PageId) => {
    setCameFromCampus(true);
    handleNavigate(page);
  };

  useEffect(() => {
    if (currentPage === 'walkthrough' || currentPage === 'home' || currentPage === 'admin') {
      setCameFromCampus(false);
    }
  }, [currentPage]);
  const [selectedTrackForRegister, setSelectedTrackForRegister] = useState<string>('');

  const { isAuthenticated, isLiveEditMode } = useCMS();

  // In-page quick section editor state
  const [quickEditorSection, setQuickEditorSection] = useState<QuickEditorSection | null>(null);
  const [quickEditorItem, setQuickEditorItem] = useState<any>(null);

  // Global toast feedback system
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 4500);
  };

  // Handle URL hash navigation if present
  useEffect(() => {
    const handleHashChange = () => {
      const raw = window.location.hash.replace('#', '');
      // #news/<id> opens a single article on its own page
      const articleMatch = raw.match(/^news\/(.+)$/);
      if (articleMatch) {
        setCurrentPage('news-article');
        setCurrentParam(decodeURIComponent(articleMatch[1]));
        return;
      }
      const hash = raw as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'what-we-do',
        'programmes',
        'events',
        'gallery',
        'impact',
        'membership',
        'news',
        'contact',
        'admin',
        'walkthrough',
        'skill-topics',
        'dac',
        'member-journey',
        'aadi-sparsh',
        'youth-shivir',
        'videos',
        'social-feed',
        'event-services',
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
        setCurrentParam('');
      } else if (raw === '') {
        setCurrentPage('home');
        setCurrentParam('');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, param?: string) => {
    setCurrentPage(page);
    setCurrentParam(param ?? '');
    if (page === 'news-article' && param) {
      window.location.hash = `news/${encodeURIComponent(param)}`;
    } else {
      window.location.hash = page === 'home' ? '' : page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const handleOpenRegister = (trackTitle?: string) => {
    if (trackTitle) {
      setSelectedTrackForRegister(trackTitle);
    }
    setIsRegisterOpen(true);
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-white text-[#15233A] font-sans antialiased selection:bg-[#C99A2E] selection:text-[#15233A] ${
        isAuthenticated ? 'pt-10' : ''
      }`}
    >
      {/* Floating Admin Dock & Live Bar */}
      <AdminLiveBar
        onNavigate={handleNavigate}
        onOpenQuickEditor={(sec) => {
          setQuickEditorItem(null);
          setQuickEditorSection(sec as QuickEditorSection);
        }}
        onShowToast={showToast}
      />

      {/* Persistent Sticky Top Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenRegister={() => handleOpenRegister()}
      />

      {/* Main View Router */}
      <main className="flex-grow">
        {currentPage === 'walkthrough' && (
          <WalkthroughView
            lang={lang}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'home' && (
          <>
            {/* 1. Hero */}
            <Hero
              lang={lang}
              onNavigate={handleNavigate}
              onOpenRegister={() => handleOpenRegister()}
              onOpenQuickEdit={() => {
                setQuickEditorItem(null);
                setQuickEditorSection('hero');
              }}
            />

            {/* 2. Our Recent Work */}
            <RecentWorkSection lang={lang} onNavigate={handleNavigate} />

            {/* 3. What We Do */}
            <PillarsSection lang={lang} onNavigate={handleNavigate} />

            {/* 4. Member Voices */}
            <TestimonialsSection lang={lang} onNavigate={handleNavigate} />

            {/* 5. Join Us */}
            <CTASection lang={lang} onNavigate={handleNavigate} />
          </>
        )}

        {currentPage === 'about' && (
          <AboutView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
          />
        )}

        {currentPage === 'what-we-do' && (
          <WhatWeDoView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
          />
        )}

        {currentPage === 'programmes' && (
          <ProgrammesView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={(track) => handleOpenRegister(track)}
          />
        )}

        {currentPage === 'events' && (
          <EventsView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={(evTitle) => handleOpenRegister(evTitle)}
            onOpenAddEvent={() => {
              setQuickEditorItem(null);
              setQuickEditorSection('add_event');
            }}
            onOpenEditEvent={(ev: EventItem) => {
              setQuickEditorItem(ev);
              setQuickEditorSection('edit_event');
            }}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'gallery' && (
          <GalleryView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
            onOpenAddGallery={() => {
              setQuickEditorItem(null);
              setQuickEditorSection('add_gallery');
            }}
            onOpenEditGallery={(item: GalleryItem) => {
              setQuickEditorItem(item);
              setQuickEditorSection('edit_gallery');
            }}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'impact' && (
          <ImpactView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
          />
        )}

        {currentPage === 'membership' && (
          <MembershipView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
          />
        )}

        {currentPage === 'news' && (
          <NewsView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
          />
        )}

        {currentPage === 'news-article' && (
          <NewsArticleView articleId={currentParam} lang={lang} onNavigate={handleNavigate} />
        )}

        {currentPage === 'skill-topics' && <SkillTopicsView lang={lang} onNavigate={handleNavigate} />}

        {currentPage === 'dac' && (
          <DacView lang={lang} onNavigate={handleNavigate} onOpenRegister={() => handleOpenRegister()} />
        )}

        {currentPage === 'member-journey' && (
          <MemberJourneyView lang={lang} onNavigate={handleNavigate} onOpenRegister={() => handleOpenRegister()} />
        )}

        {currentPage === 'aadi-sparsh' && <AadiSparshView onNavigate={handleNavigate} />}

        {currentPage === 'youth-shivir' && <YouthShivirView onNavigate={handleNavigate} />}

        {currentPage === 'event-services' && <EventServicesView lang={lang} onNavigate={handleNavigate} />}

        {currentPage === 'videos' && <VideosView lang={lang} onNavigate={handleNavigate} />}

        {currentPage === 'social-feed' && (
          <SocialFeedView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenAddPost={() => {
              setQuickEditorItem(null);
              setQuickEditorSection('add_social_post');
            }}
            onOpenEditPost={(post: SocialPost) => {
              setQuickEditorItem(post);
              setQuickEditorSection('edit_social_post');
            }}
            onOpenEditSocials={() => {
              setQuickEditorItem(null);
              setQuickEditorSection('socials');
            }}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'contact' && (
          <ContactView
            lang={lang}
            onNavigate={handleNavigate}
            onOpenRegister={() => handleOpenRegister()}
          />
        )}

        {currentPage === 'admin' && (
          <AdminDashboard
            onNavigate={handleNavigate}
            lang={lang}
          />
        )}
        {currentPage === 'exploration' && (
          <CampusScene
            lang={lang}
            onNavigate={handleCampusNavigate}
            onBackToWelcome={() => handleNavigate('home')}
            onExit={() => handleNavigate('home')}
          />
        )}
        {cameFromCampus && currentPage !== 'exploration' && currentPage !== 'walkthrough' && currentPage !== 'home' && currentPage !== 'admin' && (
          <button
            onClick={() => handleNavigate('exploration')}
            className="fixed bottom-6 left-6 z-40 px-4 py-2 rounded-full bg-[#15233A] text-white border border-[#C99A2E]/50 backdrop-blur-md shadow-2xl hover:scale-105 transition-transform cursor-pointer text-sm font-medium"
          >
            Return to Campus
          </button>
        )}
      </main>

      {/* Structured Organization Footer */}
      <Footer
        onNavigate={handleNavigate}
        lang={lang}
        onOpenRegister={() => handleOpenRegister()}
        onOpenQuickEdit={() => {
          setQuickEditorItem(null);
          setQuickEditorSection('footer');
        }}
      />

      {/* Branded Google Forms Wrapper Registration Modal */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        lang={lang}
        defaultTrack={selectedTrackForRegister}
      />

      {/* In-Page Live Section Editor Modal */}
      <InPageSectionEditorModal
        section={quickEditorSection}
        targetItem={quickEditorItem}
        onClose={() => {
          setQuickEditorSection(null);
          setQuickEditorItem(null);
        }}
        onShowToast={showToast}
      />

      {/* Interactive Global Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5 fade-in duration-200">
          <div className="flex items-center gap-3 px-5 py-3 rounded-lg bg-[#15233A] text-white border border-[#C99A2E]/50 shadow-2xl backdrop-blur-md text-xs sm:text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#C99A2E] shrink-0" />
            <span>{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer ml-2"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
