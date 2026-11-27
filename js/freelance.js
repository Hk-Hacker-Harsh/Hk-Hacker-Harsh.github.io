/* =====================================================================
   FREELANCE PORTFOLIO
   Content for websites.html, video-editing.html and ai-automation.html.

   To add work: copy one of the example blocks below, paste it inside the
   right list [ ... ], remove the // in front, and fill it in.
   Put images in assets/freelance/  (about 1280x720, JPG or WebP).
   Every block ends with a comma. A missing comma breaks the page.

   Fields:
     title  - card heading
     desc   - one or two sentences (shown on the card and in the pop-up)
     img    - path to a screenshot or thumbnail (optional for YouTube videos:
              the YouTube thumbnail is used if you leave it out)
     video  - optional. A YouTube link (normal, youtu.be or Shorts) or a
              file like assets/freelance/demo.mp4. Clicking the card
              plays it in a pop-up.
     tags   - small labels, e.g. ['WordPress', 'WooCommerce']
     links  - optional buttons, e.g. [{ label: 'Visit site', url: 'https://...' }]
   ===================================================================== */
window.FREELANCE = {

  /* ---------- websites.html ---------- */
  websites: [
    // {
    //   title: 'Client name or site name',
    //   desc: 'What the site does and what I built.',
    //   img: 'assets/freelance/websites/client-site.jpg',
    //   tags: ['WordPress', 'Elementor'],
    //   links: [{ label: 'Visit site', url: 'https://example.com' }]
    // },
    {
      title: 'PustakMart: Buy & Sell Second Hand Books Online',
      desc: 'WordPress + WooCommerce marketplace I built and ran for buying and selling used books, with sell requests, donations and SEO that reached 40K+ impressions with zero ad spend.',
      img: 'assets/images/projects/Pustakmart.png',
      tags: ['WordPress', 'WooCommerce', 'SEO'],
      links: [{ label: 'Visit site (not active now)', url: 'https://pustakmart.com/' }]
    },
  ],

  /* ---------- video-editing.html ---------- */
  video: [
    // {
    //   title: 'Video title',
    //   desc: 'What kind of edit this was.',
    //   video: 'https://www.youtube.com/watch?v=VIDEO_ID',
    //   tags: ['YouTube', 'Premiere Pro']
    // },
    {
      title: 'Wahi Ravan Hu Mai | Rap Song | Fan Made',
      desc: 'Fan-made rap music video, edited to the beat.',
      video: 'https://youtu.be/jYDGSAjTP9g',
      tags: ['YouTube', 'Music video']
    },
  ],

  /* ---------- ai-automation.html ---------- */
  automation: [
    // {
    //   title: 'Automation name',
    //   desc: 'Problem it solves and what it does.',
    //   img: 'assets/freelance/automation/workflow.png',
    //   video: 'https://youtu.be/VIDEO_ID',   // optional demo video
    //   tags: ['n8n', 'OpenAI', 'Google Sheets'],
    //   links: [{ label: 'GitHub', url: 'https://github.com/...' }]
    // },
    {
      title: "What's Going On: Automated News-to-Video Platform",
      desc: 'A fully autonomous AI media pipeline: it ingests breaking news, verifies facts through a Cloudflare Worker API, generates vertical graphics with FLUX.2, renders faceless short videos with TTS and burned-in subtitles (FastAPI + FFmpeg), and auto-publishes to Blogger, Facebook, Instagram, LinkedIn and Telegram via Make.com.',
      img: "assets/images/projects/What's-Going-On.png",
      tags: ['AI', 'Make.com', 'n8n', 'FastAPI', 'FFmpeg'],
      links: [
        { label: 'View GitHub', url: "https://github.com/Hk-Hacker-Harsh/Workflows/tree/main/What's%20Going%20On" },
        { label: 'Blogger', url: 'https://whatsgoingon.harshkhandal.dev/' },
        { label: 'Instagram', url: 'https://www.instagram.com/whats_.going_on/' },
        { label: 'Facebook', url: 'https://www.facebook.com/people/Whats-Going-On/61589833215074/' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/company/whats-goingon/' }
      ]
    },
  ]

};
