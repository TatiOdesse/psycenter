import React from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** Shared site actions. Use asChild for a semantic Link or external anchor. */
export default function ActionButton({
  children, className, variant = 'outline', size = 'default', asChild = false,
  loading = false, disabled = false, selected, type = 'button', ...props
}) {
  const child = asChild ? React.Children.only(children) : null;
  const content = (
    <>
      <span className="site-button__label">{child ? child.props.children : children}</span>
      {loading && <Loader2 className="site-button__spinner animate-spin" aria-hidden="true" />}
    </>
  );

  return (
    <Button asChild={asChild} variant="site" size="site"
      type={asChild ? undefined : type}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined} aria-pressed={selected}
      data-loading={loading || undefined} data-selected={selected}
      className={cn('site-button whitespace-normal rounded-none font-normal text-[10px]',
        `site-button--${variant}`, `site-button--${size}`, className)}
      {...props}>
      {child ? React.cloneElement(child, undefined, content) : content}
    </Button>
  );
}
