import { dom } from '../lib/dom';

/** Third-party widgets and tracking from the original page, kept so it renders as the site does: safe to remove. */
export function ChatWidget() {
  return (
    <>
      <next-route-announcer style={{ position: "absolute" }} ref={dom({ shadow: { mode: "open", html: "<div aria-live=\"assertive\" id=\"__next-route-announcer__\" role=\"alert\" style=\"position: absolute; border: 0px; height: 1px; margin: -1px; padding: 0px; width: 1px; clip: rect(0px, 0px, 0px, 0px); overflow: hidden; white-space: nowrap; overflow-wrap: normal;\"></div>" } })} />
      {" "}
    </>
  );
}
