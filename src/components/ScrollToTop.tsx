import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Shine Star Hand Car Wash | Hand Car Wash & Valeting in Birmingham',
    description:
      'Give your car the shine it deserves at Shine Star Hand Car Wash, 314 Summer Lane, Birmingham B19 3RH. Wash & Dry from £7, Inside & Out, Mini Valet, and Full Valet.',
  },
  '/about': {
    title: 'About Us | Shine Star Hand Car Wash Birmingham',
    description:
      'Learn about Shine Star Hand Car Wash in Birmingham — our story, mission, commitment to safe hand washing, and why drivers choose us 7 days a week.',
  },
  '/services': {
    title: 'Services & Pricing | Shine Star Hand Car Wash Birmingham',
    description:
      'Transparent Birmingham hand car wash pricing: Wash & Dry £7, Inside & Out £15/£20, Mini Valet £20/£25, Full Valet from £50. Send us your car model for an exact quote.',
  },
  '/gallery': {
    title: 'Our Work & Video Gallery | Shine Star Hand Car Wash',
    description:
      'Browse real car wash photos and detailing video reels from Shine Star Hand Car Wash on Summer Lane, Birmingham.',
  },
  '/contact': {
    title: 'Contact, Directions & Opening Hours | Shine Star Hand Car Wash',
    description:
      'Visit Shine Star Hand Car Wash at Yard & Car Park, 314 Summer Lane, Birmingham B19 3RH. Open Monday–Sunday 9:00 AM – 7:00 PM. Call or WhatsApp +44 7310 281656.',
  },
};

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const meta = ROUTE_META[pathname] ?? ROUTE_META['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [pathname]);

  return null;
}
