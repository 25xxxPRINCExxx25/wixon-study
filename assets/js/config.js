/* ------------------------------------------------------------------
   WIXON STUDY — single place to edit contact details.

   Everything on the site that shows the phone number, email, address,
   website or WhatsApp link reads from here, plus the enquiry form's
   send buttons and the Google map.

   Address is city-level only for now: no street line or PIN has been
   given, so the map centres on the city instead of a building.
   ------------------------------------------------------------------ */
window.WIXON_CONFIG = {
  siteUrl: "https://25xxxprincexxx25.github.io/wixon-study",

  contact: {
    configured: true,

    phoneDisplay: "+91 91177 27282",
    // Digits only with country code, e.g. "+919876543210".
    // Required for the WhatsApp button and the form's WhatsApp handoff.
    phoneE164: "+919117727282",

    email: "support@wixonstudy.org",
    address: "Didarganj, Patna City, Bihar, India",
    // Website row is hidden while this is empty. Set both lines once a real
    // domain points at the site, e.g. "wixonstudy.org" + "https://wixonstudy.org".
    websiteDisplay: "",
    websiteHref: "",

    // Full address for the Google map embed. Empty = map stays a placeholder.
    mapQuery: "Didarganj, Patna City, Bihar, India"
  },

  // Leave a value empty and that icon is not rendered at all.
  socials: {
    instagram: "",
    linkedin: "",
    facebook: "",
    youtube: ""
  }
};
