/* ------------------------------------------------------------------
   WIXON STUDY — single place to edit contact details.

   Everything on the site that shows the phone number, email, address,
   website or WhatsApp link reads from here, plus the enquiry form's
   send buttons and the Google map.

   Fill these in, then set configured:true. Until then the site shows
   the bracketed placeholders from the brief and the form tells the
   visitor plainly that the enquiry has not been sent.
   ------------------------------------------------------------------ */
window.WIXON_CONFIG = {
  siteUrl: "https://25xxxprincexxx25.github.io/wixon-study",

  contact: {
    configured: false,

    phoneDisplay: "[Contact Number]",
    // Digits only with country code, e.g. "+919876543210".
    // Required for the WhatsApp button and the form's WhatsApp handoff.
    phoneE164: "",

    email: "[Official Email]",
    address: "[Institute Address]",
    websiteDisplay: "[Website URL]",
    websiteHref: "",

    // Full address for the Google map embed. Empty = map stays a placeholder.
    mapQuery: ""
  },

  // Leave a value empty and that icon is not rendered at all.
  socials: {
    instagram: "",
    linkedin: "",
    facebook: "",
    youtube: ""
  }
};
