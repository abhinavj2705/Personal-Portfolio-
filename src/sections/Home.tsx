import { ArrowDown } from 'lucide-react';
import { ArrowLink } from '../components/ui/ArrowLink';
import { Portrait } from '../components/ui/Portrait';
import { profile } from '../data/profile';

export function Home() {
  return (
    <section id="home" className="relative">
      <div className="container-editorial flex min-h-[88svh] flex-col justify-center pb-12 pt-24 sm:pt-28 lg:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1
              className="hero-reveal mt-6 font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-ink"
              style={{ animationDelay: '0.05s' }}
            >
              {profile.firstName}
              <br />
              <span className="text-muted">{profile.lastName}</span>
            </h1>

            <p
              className="hero-reveal mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-accent"
              style={{ animationDelay: '0.13s' }}
            >
              <span>{profile.role}</span>
            </p>

            <p
              className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: '0.21s' }}
            >
              {profile.summary}
            </p>

            <div
              className="hero-reveal mt-7 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '0.29s' }}
            >
              <ArrowLink href="#projects" variant="solid">
                View selected work
              </ArrowLink>
              <ArrowLink
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                variant="outline"
              >
                Download resume
              </ArrowLink>
            </div>

            <dl
              className="hero-reveal mt-9 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-5 sm:grid-cols-3"
              style={{ animationDelay: '0.37s' }}
            >
              <div>
                <dt className="eyebrow text-faint">University</dt>
                <dd className="mt-2 text-sm text-ink">{profile.university}</dd>
              </div>
              <div>
                <dt className="eyebrow text-faint">Degree</dt>
                <dd className="mt-2 text-sm text-ink">{profile.degree}</dd>
              </div>
              <div>
                <dt className="eyebrow text-faint">Graduation</dt>
                <dd className="mt-2 text-sm text-ink">{profile.graduation}</dd>
              </div>
            </dl>
          </div>

          <div
            className="hero-reveal hero-reveal--portrait lg:col-span-5"
            style={{ animationDelay: '0.15s' }}
          >
            <Portrait />
          </div>
        </div>

        <div className="mt-10 hidden items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-faint sm:flex">
          <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Scroll to explore</span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
          <span>00 / 08</span>
        </div>
      </div>
    </section>
  );
}
