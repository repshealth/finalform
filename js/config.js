/* ==================================================================
   FINAL FORM PHYSIQUE  |  site settings
   Every page reads from here, so each link only needs setting once.
   Anything left empty is hidden on the page.
   ================================================================== */
window.FF_CONFIG = {

  /* REPS dashboard: where quiz leads are saved. FF client slug must
     match Dallas's account in the dashboard. */
  leadsEndpoint: "https://repshealthgrowth.com/api/forms",
  client: "final-form-physique",

  /* Calendly event link for the coaching call, e.g.
     "https://calendly.com/finalform/coaching-call".
     It is embedded on book-call.html. */
  calendly: "https://calendly.com/dbathletics/30min",

  /* Dallas's WhatsApp number, digits only with country code,
     e.g. "15551234567". Used on the call-booked page and the
     one-off program pages. */
  whatsapp: "",

  /* Checkout links for the one-off 12-week programs (people whose
     budget is under $100 land on these). */
  checkout: {
    "fat-loss":      "https://final-form-app.web.app/p/the-12-week-fat-loss-program/one-time",
    "build-muscle":  "https://final-form-app.web.app/p/the-12-week-build-muscle-program/one-time",
    "competition":   "https://final-form-app.web.app/p/classic-physique-plan/one-time"
  },

  /* Prices shown on the one-off program pages, e.g. "$79".
     Leave empty to show no price. */
  price: {
    "fat-loss":      "",
    "build-muscle":  "",
    "competition":   ""
  },

  /* Video on the call-booked page. A YouTube or Vimeo link, or a path
     to an .mp4 in this repo (e.g. "videos/welcome.mp4"). */
  callVideo: "",

  /* Client transformations for the "Results" section on the homepage.
     Shown in this order in the slider. Put each photo in images/results/
     (a before-and-after side by side) and add a line here. name, result
     and detail are optional captions. With none listed, the section hides.

     Example:
       { image: "images/results/marcus.jpg", name: "Marcus", result: "Down 18 lbs", detail: "12 weeks, fat loss" },
  */
  results: [
    { image: "images/results/01.webp" },
    { image: "images/results/02.webp" },
    { image: "images/results/03.webp" },
    { image: "images/results/04.webp" },
    { image: "images/results/05.webp" },
    { image: "images/results/06.webp" },
    { image: "images/results/07.webp" },
    { image: "images/results/08.webp" },
    { image: "images/results/09.webp" },
    { image: "images/results/10.webp" },
    { image: "images/results/11.webp" },
    { image: "images/results/12.webp" },
    { image: "images/results/13.webp" },
    { image: "images/results/14.webp" },
    { image: "images/results/15.webp" },
    { image: "images/results/16.webp" },
    { image: "images/results/17.webp" },
    { image: "images/results/18.webp" },
    { image: "images/results/19.webp" },
    { image: "images/results/20.webp" },
    { image: "images/results/21.webp" },
    { image: "images/results/22.webp" },
    { image: "images/results/23.webp" },
    { image: "images/results/24.webp" },
    { image: "images/results/25.webp" },
    { image: "images/results/26.webp" },
    { image: "images/results/27.webp" },
    { image: "images/results/28.webp" },
    { image: "images/results/29.webp" },
    { image: "images/results/30.webp" },
    { image: "images/results/31.webp" }
  ]
};
