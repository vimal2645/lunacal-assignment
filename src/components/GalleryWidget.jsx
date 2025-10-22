import { useState } from 'react';

export default function GalleryWidget() {
  const [images, setImages] = useState([
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80'
  ]);
  const addImage = () => setImages([...images, images[0]]);
  return (
    <div>
      <div>Gallery <button onClick={addImage}>+ ADD IMAGE</button></div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {images.map((img, idx) => (
          <img key={idx} src={img} alt="gallery" style={{ width: '200px', height: '200px', objectFit: 'cover' }} />
        ))}
      </div>
    </div>
  );
}
