import React, { useState, useEffect, useCallback, useRef, memo } from 'react';

const CertificationModal = memo(function CertificationModal({
  certs,
  activeIndex,
  isOpen,
  onClose,
  onNavigate,
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageRef = useRef(null);
  const containerRef = useRef(null);
  const lastTouchDistance = useRef(null);
  const lastTouchCenter = useRef(null);
  const panStart = useRef({ x: 0, y: 0 });
  const panOffset = useRef({ x: 0, y: 0 });

  const cert = certs[activeIndex];

  // Reset zoom/pan on cert change
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setImageLoaded(false);
  }, [activeIndex]);

  // Prevent body scroll when modal open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'Escape':
          handleClose();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          onNavigate(activeIndex - 1 < 0 ? certs.length - 1 : activeIndex - 1);
          break;
        case 'ArrowRight':
          e.preventDefault();
          onNavigate(activeIndex + 1 >= certs.length ? 0 : activeIndex + 1);
          break;
        case '+':
        case '=':
          e.preventDefault();
          setZoom((z) => Math.min(z + 0.25, 5));
          break;
        case '-':
          e.preventDefault();
          setZoom((z) => Math.max(z - 0.25, 0.5));
          break;
        case '0':
          e.preventDefault();
          setZoom(1);
          setPan({ x: 0, y: 0 });
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, certs.length, onNavigate]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 250);
  }, [onClose]);

  const handleBackdropClick = useCallback((e) => {
    if (e.target === containerRef.current) {
      handleClose();
    }
  }, [handleClose]);

  // --- Mouse Drag to Pan ---
  const handleMouseDown = useCallback((e) => {
    if (zoom <= 1) return;
    e.preventDefault();
    setIsPanning(true);
    panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  }, [zoom, pan]);

  const handleMouseMove = useCallback((e) => {
    if (!isPanning) return;
    setPan({
      x: e.clientX - panStart.current.x,
      y: e.clientY - panStart.current.y,
    });
  }, [isPanning]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  // --- Touch: Pinch to Zoom & Pan ---
  const getTouchDistance = useCallback((touches) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }, []);

  const getTouchCenter = useCallback((touches) => ({
    x: (touches[0].clientX + touches[1].clientX) / 2,
    y: (touches[0].clientY + touches[1].clientY) / 2,
  }), []);

  const handleTouchStart = useCallback((e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      lastTouchDistance.current = getTouchDistance(e.touches);
      lastTouchCenter.current = getTouchCenter(e.touches);
    } else if (e.touches.length === 1 && zoom > 1) {
      panStart.current = { x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y };
      setIsPanning(true);
    }
  }, [zoom, pan, getTouchDistance, getTouchCenter]);

  const handleTouchMove = useCallback((e) => {
    if (e.touches.length === 2 && lastTouchDistance.current !== null) {
      e.preventDefault();
      const currentDistance = getTouchDistance(e.touches);
      const scale = currentDistance / lastTouchDistance.current;
      setZoom((z) => Math.min(Math.max(z * scale, 0.5), 5));
      lastTouchDistance.current = currentDistance;

      const currentCenter = getTouchCenter(e.touches);
      if (lastTouchCenter.current) {
        setPan((p) => ({
          x: p.x + (currentCenter.x - lastTouchCenter.current.x),
          y: p.y + (currentCenter.y - lastTouchCenter.current.y),
        }));
      }
      lastTouchCenter.current = currentCenter;
    } else if (e.touches.length === 1 && isPanning) {
      setPan({
        x: e.touches[0].clientX - panStart.current.x,
        y: e.touches[0].clientY - panStart.current.y,
      });
    }
  }, [isPanning, getTouchDistance, getTouchCenter]);

  const handleTouchEnd = useCallback(() => {
    lastTouchDistance.current = null;
    lastTouchCenter.current = null;
    setIsPanning(false);
  }, []);

  // Double-click/tap to reset zoom
  const handleDoubleClick = useCallback(() => {
    if (zoom > 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(2.5);
    }
  }, [zoom]);

  // Mouse wheel zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.15 : 0.15;
    setZoom((z) => Math.min(Math.max(z + delta, 0.5), 5));
  }, []);

  const handleDownload = useCallback(() => {
    const link = document.createElement('a');
    link.href = cert.imageJpg;
    link.download = `${cert.name.replace(/[^a-zA-Z0-9]/g, '_')}_Certificate.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [cert]);

  const handlePrev = useCallback(() => {
    onNavigate(activeIndex - 1 < 0 ? certs.length - 1 : activeIndex - 1);
  }, [activeIndex, certs.length, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate(activeIndex + 1 >= certs.length ? 0 : activeIndex + 1);
  }, [activeIndex, certs.length, onNavigate]);

  if (!isOpen || !cert) return null;

  return (
    <div
      className={`cert-modal ${isClosing ? 'cert-modal--closing' : 'cert-modal--open'}`}
      ref={containerRef}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate: ${cert.name}`}
    >
      {/* Close Button */}
      <button className="cert-modal__close" onClick={handleClose} aria-label="Close modal">
        ✕
      </button>

      {/* Navigation Arrows */}
      {certs.length > 1 && (
        <>
          <button className="cert-modal__nav cert-modal__nav--prev" onClick={handlePrev} aria-label="Previous certificate">
            ‹
          </button>
          <button className="cert-modal__nav cert-modal__nav--next" onClick={handleNext} aria-label="Next certificate">
            ›
          </button>
        </>
      )}

      {/* Image Area */}
      <div
        className="cert-modal__image-container"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDoubleClick={handleDoubleClick}
        onWheel={handleWheel}
        style={{ cursor: zoom > 1 ? (isPanning ? 'grabbing' : 'grab') : 'zoom-in' }}
      >
        {/* Loading spinner */}
        {!imageLoaded && (
          <div className="cert-modal__spinner">
            <div className="cert-modal__spinner-ring" />
          </div>
        )}

        <picture>
          <source srcSet={cert.imageWebp} type="image/webp" />
          <source srcSet={cert.imageJpg} type="image/jpeg" />
          <img
            ref={imageRef}
            src={cert.imageJpg}
            alt={cert.name}
            className={`cert-modal__image ${imageLoaded ? 'cert-modal__image--loaded' : ''}`}
            onLoad={() => setImageLoaded(true)}
            draggable={false}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isPanning ? 'none' : 'transform 0.2s ease-out',
            }}
          />
        </picture>
      </div>

      {/* Bottom Bar */}
      <div className="cert-modal__footer">
        <div className="cert-modal__info">
          <h3 className="cert-modal__title">{cert.name}</h3>
          <p className="cert-modal__issuer">{cert.issuer} • {cert.date}</p>
          {cert.detail && <p className="cert-modal__detail">{cert.detail}</p>}
        </div>
        <div className="cert-modal__actions">
          <div className="cert-modal__zoom-controls">
            <button onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))} aria-label="Zoom out" title="Zoom out">−</button>
            <span className="cert-modal__zoom-level">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom((z) => Math.min(z + 0.25, 5))} aria-label="Zoom in" title="Zoom in">+</button>
            <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} aria-label="Reset zoom" title="Reset zoom">⟳</button>
          </div>
          <button className="cert-modal__download" onClick={handleDownload} title="Download certificate">
            ⬇ Download
          </button>
        </div>
      </div>

      {/* Counter */}
      {certs.length > 1 && (
        <div className="cert-modal__counter">
          {activeIndex + 1} / {certs.length}
        </div>
      )}
    </div>
  );
});

export default CertificationModal;
