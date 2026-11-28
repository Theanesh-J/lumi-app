import { ArrowLeft } from 'lucide-react';
import Logo from './Logo.jsx';

/** Shared layout: header (back + logo), scrollable body, sticky footer for the main CTA. */
export default function Screen({ onBack, footer, children, className = '', hideLogo = false, headerRight = null }) {
  return (
    <div className={`screen ${className}`.trim()}>
      <header className="screen__header">
        {onBack ? (
          <button type="button" className="icon-btn" onClick={onBack} aria-label="Back">
            <ArrowLeft size={22} />
          </button>
        ) : (
          <span className="icon-btn icon-btn--spacer" />
        )}
        {hideLogo ? <span /> : <Logo size="sm" />}
        {headerRight || <span className="icon-btn icon-btn--spacer" />}
      </header>
      <main className="screen__body">{children}</main>
      {footer && <footer className="screen__footer">{footer}</footer>}
    </div>
  );
}
