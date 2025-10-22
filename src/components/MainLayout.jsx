import TabsWidget from './TabsWidget';
import GalleryWidget from './GalleryWidget';

export default function MainLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Left side remains empty for laptop screens */}
      <div style={{ flex: 1, display: 'none', minWidth: '0', maxWidth: '50%', background: '#fff' }} className="md:block" />
      {/* Right side with widgets */}
      <div style={{ flex: 1, minWidth: '0', maxWidth: '50%', display: 'flex', flexDirection: 'column', gap: '32px', padding: '40px' }}>
        <TabsWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}
