import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import './LoadingScreen.css';
import { images } from '@/content';

// Only what's on screen first; the rest loads lazily.
const ASSETS = [images.exterior];

type LoaderState = 'loading' | 'leaving' | 'hidden';

interface LoadingScreenProps {
  onFinished?: () => void;
}

const LoadingScreen = ({ onFinished }: LoadingScreenProps) => {
  const [state, setState] = useState<LoaderState>('loading');
  const [progress, setProgress] = useState(8);
  const [canSkip, setCanSkip] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const startedAt = useRef(Date.now());
  const finishedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try { sessionStorage.setItem('baz-loaded', '1'); } catch { /* storage is optional */ }
    setProgress(100);
    setState('leaving');
    window.setTimeout(() => {
      setState('hidden');
      onFinished?.();
    }, 620);
  }, [onFinished]);

  // Returning within the same visit skips straight to the page.
  useEffect(() => {
    if (!document.documentElement.classList.contains('seen')) return;
    finishedRef.current = true;
    setState('hidden');
    onFinished?.();
  }, [onFinished]);

  useEffect(() => {
    if (state !== 'loading') {
      document.body.style.removeProperty('overflow');
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      if (previousOverflow) document.body.style.overflow = previousOverflow;
      else document.body.style.removeProperty('overflow');
    };
  }, [state]);

  useEffect(() => {
    if (document.documentElement.classList.contains('seen')) return;
    let done = 0;
    let cancelled = false;
    const total = ASSETS.length + 1;

    const step = () => {
      if (cancelled) return;
      done += 1;
      setProgress(Math.min(96, Math.round((done / total) * 100)));
      if (done === total) window.setTimeout(dismiss, Math.max(0, 900 - (Date.now() - startedAt.current)));
    };

    ASSETS.forEach((asset) => {
      const image = new Image();
      image.onload = step;
      image.onerror = step;
      image.sizes = '(min-width: 1024px) 640px, 100vw';
      image.srcset = `${asset.small} 800w, ${asset.src} ${asset.width}w`;
      image.src = asset.src;
    });
    if (document.fonts) document.fonts.ready.then(step);
    else step();

    const skipTimer = window.setTimeout(() => setCanSkip(true), 2000);
    const safetyTimer = window.setTimeout(dismiss, 3500);
    return () => {
      cancelled = true;
      window.clearTimeout(skipTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [dismiss]);

  useEffect(() => {
    if (state !== 'loading') return;
    let timer = 0;
    const scheduleBlink = () => {
      timer = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => setBlinking(false), 170);
        scheduleBlink();
      }, 1800 + Math.random() * 1600);
    };
    scheduleBlink();
    return () => window.clearTimeout(timer);
  }, [state]);

  const trackEyes = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    setPupil({ x: Math.max(-5, Math.min(5, dx * 10)), y: Math.max(-4, Math.min(4, dy * 8)) });
  };

  if (state === 'hidden') return null;

  return (
    <div
      className={`loading-screen ${state === 'leaving' ? 'loading-screen--leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Loading Bahar Al Zafran"
      onPointerMove={trackEyes}
      onPointerLeave={() => setPupil({ x: 0, y: 0 })}
    >
      <div className="loading-screen__grain" aria-hidden="true" />
      <header className="loading-screen__brand">
        <span>Bahar Al Zafran</span>
        <span className="font-noto-kufi" dir="rtl">بحر الزعفران</span>
      </header>

      <div className="loading-screen__content">
        <div className="loading-screen__stage" aria-hidden="true">
          <svg className="pencil-loader" viewBox="0 0 200 200">
            <defs>
              <clipPath id="loader-pencil-eraser"><rect height="30" width="30" ry="5" rx="5" /></clipPath>
            </defs>
            <circle className="pencil-loader__stroke" r="70" strokeDasharray="439.82 439.82" strokeDashoffset="439.82" transform="rotate(-113,100,100)" />
            <g className="pencil-loader__rotate" transform="translate(100,100)">
              <g fill="none">
                <circle className="pencil-loader__body1" r="64" strokeDasharray="402.12 402.12" strokeDashoffset="402" strokeWidth="30" transform="rotate(-90)" />
                <circle className="pencil-loader__body2" r="74" strokeDasharray="464.96 464.96" strokeDashoffset="465" strokeWidth="10" transform="rotate(-90)" />
                <circle className="pencil-loader__body3" r="54" strokeDasharray="339.29 339.29" strokeDashoffset="339" strokeWidth="10" transform="rotate(-90)" />
              </g>
              <g className="pencil-loader__eraser" transform="rotate(-90) translate(49,0)">
                <g className="pencil-loader__eraser-skew">
                  <rect className="pencil-loader__eraser-main" height="30" width="30" ry="5" rx="5" />
                  <rect className="pencil-loader__eraser-side" clipPath="url(#loader-pencil-eraser)" height="30" width="5" />
                  <rect className="pencil-loader__metal" height="20" width="30" />
                  <rect className="pencil-loader__metal-shadow" height="20" width="15" />
                  <rect className="pencil-loader__metal-shine" height="20" width="5" />
                </g>
              </g>
              <g className="pencil-loader__point" transform="rotate(-90) translate(49,-30)">
                <polygon className="pencil-loader__wood" points="15 0,30 30,0 30" />
                <polygon className="pencil-loader__wood-shadow" points="15 0,6 30,0 30" />
                <polygon className="pencil-loader__lead" points="15 0,20 10,10 10" />
              </g>
            </g>
          </svg>

          <div className={`loader-face ${blinking ? 'loader-face--blink' : ''}`}>
            {[0, 1].map((eye) => (
              <span className="loader-eye" key={eye}>
                <span className="loader-pupil" style={{ transform: `translate(${pupil.x}px, ${pupil.y}px)` }}>
                  <span className="loader-catchlight" />
                </span>
                <span className="loader-eyelid loader-eyelid--top" />
                <span className="loader-eyelid loader-eyelid--bottom" />
              </span>
            ))}
          </div>
          <span className="loading-screen__chomp">READY</span>
        </div>

        <p className="loading-screen__heading">Preparing the spice market</p>
        <p>Bringing the saffron, herbs and mill into view.</p>
        <div className="loading-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="loading-progress__label" aria-live="polite">{progress}% loaded</span>

        <div className={`loading-screen__skip ${canSkip ? 'loading-screen__skip--ready' : ''}`}>
          {canSkip && (
            <Button onClick={dismiss} className="loading-screen__skip-button" size="lg">
              <FastForward />
              Skip loading
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;