import { GalleryArchiveSection, GalleryHero, GalleryTimelineSection } from '../components/GalleryHero.jsx';

const clamp01 = value => Math.min(Math.max(value, 0), 1);

export const Home = ({ scrollY = 0, onNavigate, entered = true }) => {
  const progress = clamp01(scrollY / 980);

  return (
    <div className={`opc-gallery-page ${entered ? 'is-gallery-entered' : 'is-gallery-waiting'}`}>
      <GalleryHero progress={progress} onNavigate={onNavigate} />
      <GalleryArchiveSection />
      <GalleryTimelineSection onNavigate={onNavigate} />
    </div>
  );
};
