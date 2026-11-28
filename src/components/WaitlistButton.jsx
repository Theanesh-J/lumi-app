import { useState } from 'react';
import { WAITLIST_URL, isWaitlistPlaceholder } from '../config.js';
import Button from './Button.jsx';

export default function WaitlistButton({ variant = 'primary' }) {
  const [notice, setNotice] = useState(false);
  const placeholder = isWaitlistPlaceholder();

  if (placeholder) {
    return (
      <div className="waitlist">
        <Button variant={variant} onClick={() => setNotice(true)} data-testid="waitlist">
          Join the Kickstarter Waitlist
        </Button>
        {notice && (
          <p className="tiny center waitlist__notice" role="status">
            The Kickstarter page is coming soon. Check back shortly!
          </p>
        )}
      </div>
    );
  }
  return (
    <Button variant={variant} href={WAITLIST_URL} data-testid="waitlist">
      Join the Kickstarter Waitlist
    </Button>
  );
}
