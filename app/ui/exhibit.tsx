import { useLayoutEffect, useRef, type ReactNode } from 'react';
import './exhibit.css';

export type ExhibitState = {
  theme: string;
  place: string;
  tabs: string[];
  screen: number;
  open: (screen: number) => void;
  content: ReactNode;
  credit: ReactNode;
  prompt: string;
  next: number;
  action: string;
  step?: string;
};

export function Exhibit({ demo }: { demo: ExhibitState }) {
  const { screen, open, tabs, theme, content, credit, step } = demo;
  const body = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    const node = body.current!;
    if (!first.current) {
      node.scrollTop = 0;
      node.focus({ preventScroll: true });
    }
    first.current = false;
  }, [screen, step]);
  return (
    <>
      <div className={'exhibit ' + theme}>
        <nav aria-label={demo.place + ' controls'}>
          {tabs.map((name, i) => (
            <button
              key={name}
              aria-current={screen === i ? 'step' : undefined}
              onClick={() => open(i)}
            >
              {name}
            </button>
          ))}
        </nav>
        <div
          className="exhibit-page"
          role="region"
          tabIndex={-1}
          ref={body}
          aria-label={tabs[screen]}
        >
          <div key={screen}>{content}</div>
        </div>
      </div>
      <div className="agent-credit">{credit}</div>
    </>
  );
}
