import { useMemo, useState } from 'react';
import { Modal } from '../components/Modal';
import { useAppContext } from '../context/AppContext';

const categories = ['All', 'UI Designs', 'Website Screenshots', 'Graphics', 'Certificates', 'Workspace'];

export function GalleryPage() {
  const { gallery } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<(typeof gallery)[number] | null>(null);

  const visibleGallery = useMemo(() => {
    if (activeCategory === 'All') return gallery;
    return gallery.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallery]);

  return (
    <div className="page">
      <h1 className="hero-title" style={{ fontSize: '2rem' }}>Image Gallery</h1>
      <p className="muted">A polished archive of screenshots, design concepts, certificates, and creative snapshots.</p>
      <div className="filter-bar" style={{ marginTop: '1rem' }}>
        {categories.map((category) => (
          <button key={category} className={`filter-chip ${activeCategory === category ? 'active' : ''}`} onClick={() => setActiveCategory(category)} type="button">
            {category}
          </button>
        ))}
      </div>
      <div className="card-grid" style={{ marginTop: '1rem' }}>
        {visibleGallery.map((item) => (
          <article key={item.id} className="gallery-card">
            <img className="gallery-image" src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p className="muted">{item.description}</p>
            <button className="btn btn-secondary" onClick={() => setSelectedImage(item)} type="button" style={{ marginTop: '0.7rem' }}>
              Preview
            </button>
          </article>
        ))}
      </div>
      <Modal open={Boolean(selectedImage)} title={selectedImage?.title ?? ''} onClose={() => setSelectedImage(null)}>
        {selectedImage ? <img src={selectedImage.image} alt={selectedImage.title} style={{ width: '100%', borderRadius: '16px' }} /> : null}
      </Modal>
    </div>
  );
}
