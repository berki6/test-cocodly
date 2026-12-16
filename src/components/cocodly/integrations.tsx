"use client";

import Script from "next/script";

const configured = (value?: string): value is string => Boolean(value && !/^(placeholder|dummy|changeme|your[-_ ])/i.test(value));
/** A value embedded in an inline script. */
const js = (value: string) => JSON.stringify(value).replace(/</g, "\\u003c");

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const PLAUSIBLE_SRC = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";
const AMPLITUDE_KEY = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;
const DD_TOKEN = process.env.NEXT_PUBLIC_DATADOG_CLIENT_TOKEN;
const DD_APP = process.env.NEXT_PUBLIC_DATADOG_APPLICATION_ID;
const DD_SITE = process.env.NEXT_PUBLIC_DATADOG_SITE || "datadoghq.com";
const OPENPANEL_ID = process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID;
const PADDLE_TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;

type Props = Record<string, unknown>;
type Tools = {
  posthog?: { capture?: (event: string, props?: Props) => void };
  plausible?: (event: string, options?: { props?: Props }) => void;
  amplitude?: { init?: (key: string, options?: object) => void; track?: (event: string, props?: Props) => void };
  gtag?: (...args: unknown[]) => void;
  op?: (...args: unknown[]) => void;
  DD_RUM?: { init?: (options: object) => void; addAction?: (event: string, props?: Props) => void };
  Paddle?: {
    Environment?: { set(env: string): void };
    Initialize?: (options: { token: string; eventCallback?: (event: PaddleEvent) => void }) => void;
  };
};
type PaddleEvent = { name?: string; data?: { custom_data?: { reference?: string } | null } };
const tools = () => window as unknown as Tools;

/** After a Paddle checkout, the buyer goes to the return page, which confirms the order with Paddle. */
function afterPaddleCheckout(event: PaddleEvent) {
  const reference = event.data?.custom_data?.reference;
  if (event.name !== "checkout.completed" || !reference) return;
  const to = window.location.pathname;
  window.location.assign("/checkout/return?provider=paddle&ref=" + encodeURIComponent(reference) + "&to=" + encodeURIComponent(to));
}

/** Sends one event to every connected analytics tool (sign-ups, checkout clicks, form submits…). */
export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const w = tools();
  const send = [
    () => w.posthog?.capture?.(event, props),
    () => w.plausible?.(event, { props }),
    () => w.amplitude?.track?.(event, props),
    () => w.gtag?.("event", event, props),
    () => w.op?.("track", event, props),
    () => w.DD_RUM?.addAction?.(event, props),
  ];
  for (const fn of send) {
    try {
      fn();
    } catch {
      // One tool failing never blocks the others.
    }
  }
}

function sentryLoaderKey(dsn: string): string | null {
  try {
    return new URL(dsn).username || null;
  } catch {
    return null;
  }
}

/** The RUM browser bundle for a Datadog site (regional v7 bundles; gov has its own). */
function datadogScript(site: string): string {
  if (site === "ddog-gov.com") return "https://www.datadoghq-browser-agent.com/datadog-rum-v7.js";
  const region = site === "datadoghq.eu" ? "eu1" : site.match(/^(us3|us5|ap1|ap2|uk1)\./)?.[1] ?? "us1";
  return "https://www.datadoghq-browser-agent.com/" + region + "/v7/datadog-rum.js";
}

const POSTHOG_SNIPPET = (key: string, host: string) =>
  '!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags onFeatureFlags onSessionId identify setPersonProperties group resetGroups reset get_distinct_id get_session_id alias set_config startSessionRecording stopSessionRecording captureException opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);' +
  "posthog.init(" + js(key) + ",{api_host:" + js(host) + ",person_profiles:'identified_only',capture_pageview:'history_change'});";

/** Mounted once in the root layout: loads every connected analytics / monitoring tool. */
export function CocodlyIntegrations() {
  const sentryKey = configured(SENTRY_DSN) ? sentryLoaderKey(SENTRY_DSN) : null;
  return (
    <>
      {configured(POSTHOG_KEY) ? (
        <Script id="cocodly-posthog" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: POSTHOG_SNIPPET(POSTHOG_KEY, POSTHOG_HOST) }} />
      ) : null}
      {configured(PLAUSIBLE_DOMAIN) ? (
        <>
          <Script
            id="cocodly-plausible-queue"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};" }}
          />
          <Script src={PLAUSIBLE_SRC} data-domain={PLAUSIBLE_DOMAIN} strategy="afterInteractive" />
        </>
      ) : null}
      {configured(AMPLITUDE_KEY) ? (
        <Script
          src={"https://cdn.amplitude.com/script/" + encodeURIComponent(AMPLITUDE_KEY) + ".js"}
          strategy="afterInteractive"
          onLoad={() => tools().amplitude?.init?.(AMPLITUDE_KEY, { autocapture: true })}
        />
      ) : null}
      {configured(GA_ID) ? (
        <>
          <Script src={"https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID)} strategy="afterInteractive" />
          <Script
            id="cocodly-ga4"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config'," + js(GA_ID) + ");",
            }}
          />
        </>
      ) : null}
      {sentryKey ? (
        <Script src={"https://js.sentry-cdn.com/" + encodeURIComponent(sentryKey) + ".min.js"} strategy="afterInteractive" crossOrigin="anonymous" />
      ) : null}
      {configured(DD_TOKEN) && configured(DD_APP) ? (
        <Script
          src={datadogScript(DD_SITE)}
          strategy="afterInteractive"
          onLoad={() =>
            tools().DD_RUM?.init?.({
              clientToken: DD_TOKEN,
              applicationId: DD_APP,
              site: DD_SITE,
              service: window.location.hostname,
              env: "production",
              sessionSampleRate: 100,
              sessionReplaySampleRate: 20,
              trackUserInteractions: true,
              trackResources: true,
              trackLongTasks: true,
              defaultPrivacyLevel: "mask-user-input",
            })
          }
        />
      ) : null}
      {configured(OPENPANEL_ID) ? (
        <>
          <Script
            id="cocodly-openpanel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html:
                "window.op=window.op||function(){(window.op.q=window.op.q||[]).push(Array.prototype.slice.call(arguments))};" +
                "window.op('init',{clientId:" + js(OPENPANEL_ID) + ",trackScreenViews:true,trackOutgoingLinks:true,trackAttributes:true});",
            }}
          />
          <Script src="https://openpanel.dev/op1.js" strategy="afterInteractive" />
        </>
      ) : null}
      {configured(PADDLE_TOKEN) ? (
        <Script
          src="https://cdn.paddle.com/paddle/v2/paddle.js"
          strategy="afterInteractive"
          onLoad={() => {
            const paddle = tools().Paddle;
            if (PADDLE_TOKEN.startsWith("test_")) paddle?.Environment?.set("sandbox");
            paddle?.Initialize?.({ token: PADDLE_TOKEN, eventCallback: afterPaddleCheckout });
          }}
        />
      ) : null}
    </>
  );
}
