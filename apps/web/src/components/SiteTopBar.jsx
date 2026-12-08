import React from 'react';
import TranslatedText from '@/components/TranslatedText';

export default function SiteTopBar() {
  return (
    <div className="site-top-bar">
      <TranslatedText translationKey="common.tagline" />
    </div>
  );
}
