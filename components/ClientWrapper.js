'use client';

import { useEffect, useState } from 'react';

export default function ClientWrapper({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by not rendering anything until mounted
  if (!mounted) return null;

  return (
    <div className="light" style={{ colorScheme: 'light' }}>
      {children}
    </div>
  );
}
