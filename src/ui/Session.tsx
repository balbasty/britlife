import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { Icon } from './bits';

/** Full-screen frame for anything with a beginning and an end: one way out, progress, content, and one row of actions in thumb reach. */
export function Session({ title, exit, exitLabel = 'Leave', progress, progressText, aside, actions, scrollKey, wide, children }: {
  title: string; exit: string; exitLabel?: string; progress?: number; progressText?: string; aside?: ComponentChildren; actions: ComponentChildren; scrollKey: string | number; wide?: boolean; children: ComponentChildren;
}) {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [scrollKey]);
  return (
    <div class={`session ${wide ? 'wide' : ''}`}>
      <header class="session-top">
        <a class="iconbtn" href={exit} aria-label={exitLabel}><Icon name="close" /></a>
        <h1>{title}</h1>
        {aside}
        {progress !== undefined && <div class="session-bar" role="progressbar" aria-label={progressText ?? 'Progress'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><span style={{ width: `${progress * 100}%` }} /></div>}
      </header>
      <div class="session-body" ref={body}><main id="main">{children}</main></div>
      <footer class="session-actions"><div>{actions}</div></footer>
    </div>
  );
}
