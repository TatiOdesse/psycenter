import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function SiteLogo({ className = 'text-2xl' }) {
  return (
    <Link to="/" className={cn('inline-block font-script focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring', className)}>
      PSYcenter
    </Link>
  );
}
