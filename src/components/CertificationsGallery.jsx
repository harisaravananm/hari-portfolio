import React, { useState, useCallback, useMemo } from 'react';
import CertificationCard from './CertificationCard';
import CertificationModal from './CertificationModal';

export default function CertificationsGallery({ certs, title, sectionId }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleCardClick = useCallback((index) => {
    setActiveIndex(index);
    setModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
  }, []);

  const handleNavigate = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  // Memoize the card list to prevent re-renders on modal state changes
  const cards = useMemo(() => (
    certs.map((cert, i) => (
      <CertificationCard
        key={cert.id}
        cert={cert}
        index={i}
        onClick={handleCardClick}
      />
    ))
  ), [certs, handleCardClick]);

  return (
    <section id={sectionId}>
      <h2>{title}</h2>
      <div className="cert-gallery-grid">
        {cards}
      </div>
      <CertificationModal
        certs={certs}
        activeIndex={activeIndex}
        isOpen={modalOpen}
        onClose={handleModalClose}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
