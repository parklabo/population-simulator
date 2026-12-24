'use client';

import { useEffect, useState } from 'react';

const key = 'park-labs:population:analytics:v1';
const origin = 'https://population-simulator.park-labs.com';
const id = 'G-SZYY60JHS1';
const frameId = 'public-map-analytics';

function read() {
  try { return (localStorage.getItem(key) ?? (typeof window !== 'undefined' && Reflect.get(window, 'plAnalyticsDefault') === true ? 'yes' : null)); } catch { return null; }
}

type SimulationEvent = 'tool_start' | 'tool_result';
let emit: ((event: SimulationEvent) => void) | undefined;

// Keep completion tied to the same opt-in and frame as the start.
export function beginSimulation() {
  const send = emit;
  send?.('tool_start');
  return () => { if (send === emit) send?.('tool_result'); };
}

function stop() {
  emit = undefined;
  const frame = document.getElementById(frameId) as HTMLIFrameElement | null;
  if (frame?.contentWindow) {
    Reflect.set(frame.contentWindow, 'ga-disable-' + id, true);
    frame.remove();
  }
  for (const name of ['pl_pop_ga', 'pl_pop_ga_SZYY60JHS1']) {
    document.cookie = name + '=; Path=/; Max-Age=0; Secure; SameSite=Lax';
  }
}

function sync() {
  if (read() !== 'yes') { stop(); return; }
  if (location.origin !== origin || location.pathname !== '/' || window.top !== window ||
      document.getElementById(frameId)) return;
  // Keep the simulation, URL parameters, and referring page out of the tag context.
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'Analytics';
  frame.id = frameId;
  frame.referrerPolicy = 'no-referrer';
  frame.src = '/measurement.html';
  frame.onload = () => {
    if (!frame.isConnected || read() !== 'yes' || !frame.contentWindow ||
        frame.contentDocument?.body.dataset.mapFrame !== '1') return;
    const win = frame.contentWindow;
    if (Reflect.has(win, 'dataLayer')) return;
    const queue: IArguments[] = [];
    Reflect.set(win, 'dataLayer', queue);
    function tag(...args: unknown[]): void;
    function tag() {
      // Google tag expects arguments objects.
      if (frame.isConnected && read() === 'yes') queue.push(arguments);
    }
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied' });
    const page = {page_location: origin + '/', page_referrer: '', page_title: 'Population Simulator'};
    const options = {...page, send_page_view: false, cookie_domain: 'none', cookie_prefix: 'pl_pop',
      cookie_flags: 'SameSite=Lax;Secure', allow_google_signals: false, allow_ad_personalization_signals: false};
    tag('set', options);
    tag('js', new Date());
    tag('config', id, {...options});
    tag('event', 'page_view', {...page, send_to: id});
    emit = event => {
      if (location.origin === origin && location.pathname === '/') {
        tag('event', event, {...page, send_to: id, service_id: 'population-simulator', event_version: '1'});
      }
    };
    const script = win.document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    script.referrerPolicy = 'no-referrer';
    win.document.head.append(script);
  };
  document.body.append(frame);
}

export default function AnalyticsChoice() {
  useEffect(() => {
    if (document.getElementById('park-analytics-ui')) return;
    const script = document.createElement('script');
    script.id = 'park-analytics-ui';
    script.src = '/park-analytics-20261224.js?v=2';
    document.head.append(script);
  }, []);
  const [choice, setChoice] = useState<string | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const refresh = () => { setChoice(read()); sync(); };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('pageshow', refresh);
    window.addEventListener('pl-analytics-region', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('pageshow', refresh);
    window.removeEventListener('pl-analytics-region', refresh);
      emit = undefined;
      document.getElementById(frameId)?.remove();
    };
  }, []);
  function choose(value: string) {
    try {
      localStorage.setItem(key, value);
      setChoice(value);
      setError(false);
      sync();
    } catch {
      stop();
      setError(true);
    }
  }
  return (
    <details data-pl-settings="" className="inline-block text-xs sm:text-sm text-cyan-200">
      <summary className="cursor-pointer underline underline-offset-2">Analytics</summary>
      <div className="absolute left-3 sm:left-4 md:left-8 mt-2 w-64 rounded-xl bg-slate-950 p-4 text-white shadow-xl border border-white/20">
        <p>Allow Google Analytics cookies to count visits, simulation starts and final results viewed? Your simulation inputs stay on this device. You can change this choice anytime.</p>
        <div className="mt-3 flex gap-2">
          {['yes', 'no'].map(value => (
            <button type="button" key={value} aria-pressed={choice === value}
              className="flex-1 rounded-lg border border-cyan-200 py-2 aria-pressed:bg-cyan-200 aria-pressed:text-black"
              onClick={() => choose(value)}>{value === 'yes' ? 'Allow' : 'Decline'}</button>
          ))}
        </div>
        {error && <p role="alert">Could not save your choice. Analytics is off.</p>}
      </div>
    </details>
  );
}
