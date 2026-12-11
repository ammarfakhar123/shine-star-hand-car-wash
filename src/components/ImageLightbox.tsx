import { useEffect } from 'react';
import { IconClose } from './PremiumIcons';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  imageSrc: string;
  category?: string;
}

export default function ImageLightbox({
  isOpen,
  onClose,
  title,
  description,
  imageSrc,
  category,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#181725] border border-white/15 rounded-[8px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div>
            {category && (
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#EE3131]">
                {category}
              </span>
            )}
            <h3 className="text-base sm:text-lg font-semibold text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="p-2 rounded-[5px] bg-white/10 hover:bg-[#EE3131] text-white transition-colors cursor-pointer"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-black aspect-video flex items-center justify-center overflow-hidden">
          <img src={imageSrc} alt={title} className="w-full h-full object-contain" />
        </div>

        <div className="px-5 py-4 bg-[#12111C] border-t border-white/10">
          <p className="text-sm text-[#D1D1D3]">{description}</p>
        </div>
      </div>
    </div>
  );
}
