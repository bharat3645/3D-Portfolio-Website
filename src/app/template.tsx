// app/template.tsx
'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

// First page load renders visible (no opacity:0 in the server HTML, so the
// hero paints immediately and counts for LCP). Only later client-side route
// changes fade in.
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useEffect(() => { hasNavigated = true; }, []);

  // IMPORTANT: opacity-only. A lingering `filter`/`transform` on this page-root
  // wrapper creates a containing block for position:fixed descendants, which
  // pins the custom cursor / scroll-progress / DotNav to the page so they
  // scroll away after the hero. Opacity does NOT establish a containing block.
  return (
    <motion.div
      key={pathname}
      initial={hasNavigated ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
