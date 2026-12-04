import Button from '../components/Button.jsx';
import { Badge, Sparkle, Starburst } from '../components/Decor.jsx';
import Logo from '../components/Logo.jsx';
import Mascot from '../components/Mascot.jsx';

const TICKER = ['Phone down', '20 minutes', 'No app to install', 'A calmer you'];

export default function Welcome({ onStart, onLeaderboards }) {
  return (
    <div className="screen screen--welcome">
      <header className="screen__header">
        <Logo />
      </header>
      <main className="screen__body welcome">
        <Badge className="tilt-l">A 20-minute challenge</Badge>

        <div className="welcome__art">
          <Sparkle size={30} className="welcome__s1" />
          <Sparkle size={18} className="welcome__s2" filled={false} />
          <Sparkle size={22} className="welcome__s3" />
          <Mascot size={128} />
          <Starburst size={88} className="welcome__burst" rotate={10}>
            Take
            <br />a break
          </Starburst>
        </div>

        <h1 className="sticker-xl">Your phone takes enough of your time.</h1>
        <p className="tag-box tilt-r">Take 20 minutes back.</p>
        <p className="lead">A small challenge. A calmer you.</p>
      </main>
      <footer className="screen__footer screen__footer--flush">
        <div className="screen__footer-inner">
          <Button onClick={onStart}>Let’s go</Button>
          <button type="button" className="text-link welcome__lb" onClick={onLeaderboards}>
            See the leaderboards
          </button>
        </div>
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="ticker__item">
                <Sparkle size={16} /> {t}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
