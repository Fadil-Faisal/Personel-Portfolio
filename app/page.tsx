import HeroSection from '@/components/HeroSection';
import SiteHeader from '@/components/SiteHeader';
import AboutTimeline from '@/components/AboutTimeline';
import ExperienceSection from '@/components/ExperienceSection';
import ShowcaseGrid from '@/components/ShowcaseGrid';
import AchievementsStrip from '@/components/AchievementsStrip';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />
      <HeroSection />
      <AboutTimeline />
      <ExperienceSection />
      <ShowcaseGrid />
      <AchievementsStrip />
      <ContactSection />
    </main>
  );
}
