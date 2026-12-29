import React, { useState, useCallback, memo } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const CertificationCard = memo(function CertificationCard({ cert, index, onClick }) {
  const [ref, isVisible] = useIntersectionObserver({ rootMargin: '200px' });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const handleImageError = useCallback(() => {
    setImageError(true);
    setImageLoaded(true);
  }, []);

  const handleClick = useCallback(() => {
    onClick(index);
  }, [onClick, index]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(index);
    }
  }, [onClick, index]);

  return (
    <div
      ref={ref}
      className="cert-card glass animate"
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${cert.name} certificate from ${cert.issuer}`}
    >
      {/* Image Container */}
      <div className="cert-card__image-wrapper">
        {/* Skeleton Loader */}
        {!imageLoaded && (
          <div className="cert-card__skeleton">
            <div className="cert-card__skeleton-shimmer" />
          </div>
        )}

        {/* Blur-up Placeholder */}
        {cert.placeholder && !imageLoaded && (
          <img
            src={cert.placeholder}
            alt=""
            aria-hidden="true"
            className="cert-card__placeholder"
          />
        )}

        {/* Actual Image (lazy loaded via IntersectionObserver) */}
        {isVisible && !imageError && (
          <picture>
            <source srcSet={cert.imageWebp} type="image/webp" />
            <source srcSet={cert.imageJpg} type="image/jpeg" />
            <img
              src={cert.imageJpg}
              alt={cert.name}
              className={`cert-card__image ${imageLoaded ? 'cert-card__image--loaded' : ''}`}
              onLoad={handleImageLoad}
              onError={handleImageError}
              decoding="async"
            />
          </picture>
        )}

        {/* Error fallback */}
        {imageError && (
          <div className="cert-card__error">
            <span>⚠️</span>
            <p>Failed to load</p>
          </div>
        )}

        {/* Hover overlay */}
        <div className="cert-card__overlay">
          <span className="cert-card__zoom-icon">🔍</span>
          <span>Click to view</span>
        </div>
      </div>

      {/* Info */}
      <div className="cert-card__info">
        <h4 className="cert-card__title">{cert.name}</h4>
        <p className="cert-card__issuer">{cert.issuer}</p>
        <div className="cert-card__meta">
          <span className="cert-card__date">{cert.date}</span>
          <span className="cert-card__size" title={`JPEG: ${cert.jpgSize} • WebP: ${cert.webpSize}`}>
            {cert.webpSize}
          </span>
        </div>
        {/* Loading status indicator */}
        {isVisible && !imageLoaded && !imageError && (
          <div className="cert-card__loading-status">
            <span className="cert-card__loading-dot" />
            Loading…
          </div>
        )}
      </div>

      {/* Progressive enhancement: noscript fallback */}
      <noscript>
        <div style={{ height: '220px', overflow: 'hidden', borderRadius: '12px', marginBottom: '1rem' }}>
          <picture>
            <source srcSet={cert.imageWebp} type="image/webp" />
            <img
              src={cert.imageJpg}
              alt={cert.name}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </picture>
        </div>
      </noscript>
    </div>
  );
});

export default CertificationCard;
