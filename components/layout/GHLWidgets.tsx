'use client';

import { useEffect } from 'react';

export default function GHLWidgets() {
  useEffect(() => {
    // GHL CHATBOT EMBED — Replace the script below with your real GHL chat widget code
    // To get your code: GHL > Sites > Chat Widget > Get Code
    //
    // Example (replace YOUR_LOCATION_ID with your actual GHL location ID):
    //
    // const script = document.createElement('script');
    // script.src = 'https://widgets.leadconnectorhq.com/loader.js';
    // script.setAttribute('data-resources-url', 'https://widgets.leadconnectorhq.com/chat-widget/loader.js');
    // script.setAttribute('data-widget-id', 'YOUR_GHL_CHAT_WIDGET_ID');
    // document.body.appendChild(script);
    // return () => { document.body.removeChild(script); };
  }, []);

  return (
    <>
      {/*
        ============================================================
        GHL CHATBOT EMBED — REPLACE THIS COMMENT WITH YOUR GHL CODE
        ============================================================
        1. Log into GoHighLevel
        2. Go to: Sites > Chat Widget > Embed
        3. Copy the <script> tag and paste it here
        4. Remove this comment block

        Example output from GHL:
        <script src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="YOUR_WIDGET_ID">
        </script>
        ============================================================
      */}

      {/*
        ============================================================
        GHL VOICE AI EMBED — REPLACE THIS COMMENT WITH YOUR GHL CODE
        ============================================================
        When your GHL Voice AI is set up, add the embed script here.
        Go to: GHL > Conversations > Voice AI > Embed
        ============================================================
      */}
    </>
  );
}
