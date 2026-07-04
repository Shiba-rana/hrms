import { useState, useEffect } from 'react';
import { CiCircleChevUp } from 'react-icons/ci';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="bg-[#0f7d12] hover:bg-[#0e7611] text-white p-3 rounded-full shadow-lg transition-all transform hover:scale-110 active:scale-90 animate-fade-in"
          aria-label="Scroll to top"
        >
          <CiCircleChevUp size={32} />
        </button>
      )}
    </div>
  );
};

export default ScrollToTopButton;
