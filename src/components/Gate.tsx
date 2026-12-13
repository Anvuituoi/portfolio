import { useEffect, useRef } from 'react';
import { hero } from '../content/profile';
import { site } from '../content/site';
import { T } from './Mark';
import { useModes } from '../flight/modes';
import { ScrollTrigger } from '../flight/scroll';
import { range, smooth } from '../flight/plan';

/* ------------------------------ Hero (Chapter 01) ------------------------------ */

function HeroHeadline({ front = false }: { front?: boolean }) {
  // The front copy is aria-hidden and only shows the second line, so the aircraft sits between the two lines.
  if (front)
    return (
      <p className="hero-h1 display" aria-hidden="true">
        <span className="hero-l1" style={{ visibility: 'hidden' }}>
          {hero.headline[0]}
        </span>
        <span className="hero-l2">{hero.headline[1]}</span>
      </p>
    );
  return (
    <h1 id="gate-title" className="hero-h1 display" tabIndex={-1}>
      <span className="hero-l1">{hero.headline[0]}</span> <span className="hero-l2">{hero.headline[1]}</span>
    </h1>
  );
}

function HeroCopy() {
  return (
    <div className="hero-copy">
      <p className="hero-support serif">{hero.supporting}</p>
      <p className="hero-identity">
        <span className="hero-name display" lang="vi">
          <T v={site.person} />
        </span>
        <span className="hero-alias mono">{site.englishName}</span>
        <span className="hero-dims">
          {hero.dimensions.map((d, i) => (
            <span key={d}>
              {i > 0 && <span aria-hidden="true"> | </span>}
              {d}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}

/* ------------------------------ Gate ------------------------------ */

/**
 * Chapter 01 and the pull-back that used to be the lounge. The hero headline lifts away while the
 * aircraft backs off the gate; the stage then scrolls out into the boarding pass.
 */
function LiveGate() {
  const wrap = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontCopy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    function apply(p: number) {
      const lift = smooth(range(p, 0.1, 0.55));
      if (backRef.current) {
        backRef.current.style.transform = `translate3d(0, ${-lift * 38}vh, 0)`;
        backRef.current.style.opacity = String(1 - lift);
        backRef.current.style.visibility = lift >= 1 ? 'hidden' : 'visible';
      }
      if (frontCopy.current) {
        frontCopy.current.style.transform = `translate3d(0, ${-lift * 38}vh, 0)`;
        frontCopy.current.style.opacity = String(1 - lift);
      }
    }
    return () => st.kill();
  }, []);

  return (
    <div ref={wrap} className="gl" data-chapters="0,1" data-splits="0.5">
      <div id="gate" className="gl-anchor" style={{ top: 0 }} data-focus="gate-title" />
      <section className="gl-back" aria-labelledby="gate-title">
        <div ref={backRef} className="hero-box">
          <HeroHeadline />
        </div>
      </section>
      <div className="gl-front">
        <div ref={frontCopy} className="hero-box hero-front">
          <div aria-hidden="true">
            <HeroHeadline front />
          </div>
          <HeroCopy />
        </div>
      </div>
    </div>
  );
}

function StillGate() {
  return (
    <section id="gate" className="gl-still-hero" data-chapters="0,1" data-splits="0.6" aria-labelledby="gate-title">
      <div className="hero-box hero-still-back">
        <HeroHeadline />
      </div>
      <div className="hero-box hero-front">
        <div aria-hidden="true">
          <HeroHeadline front />
        </div>
        <HeroCopy />
      </div>
    </section>
  );
}

export function Gate() {
  const { live } = useModes();
  return live ? <LiveGate /> : <StillGate />;
}
