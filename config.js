// =====================================================================
//  Settings for the Culfest "Find My Photos" website.
//  Keep every ' quote and , comma. If the page goes blank, one is missing.
// =====================================================================
window.FEST = {
  NAME:   'Culfest 2026',
  LOGO:   'images/fest-logo.png',
  CREDIT: 'Gokhale Rohan',              // footer: "Designed & Developed by ..."

  // Link for the "← Back to website" button (your main fest website)
  MAIN_SITE_URL: 'https://pixelgokhale.github.io/CULFEST-2026/',

  PHOTO_NOTE: 'Photos were taken at Culfest 2026. To get a photo removed, contact the ECC.',

  /* Face matching strictness
     strict: photos at or above this score are shown as "your photos".
     maybe:  photos between maybe and strict go under "Might be you".
     Strangers' photos showing up?  raise strict (e.g. 0.40).
     Own photos being missed?       lower strict (e.g. 0.32). */
  FACE_MATCH: { strict: 0.36, maybe: 0.28 },

  COLORS: { background: '#f8f0e1', maroon: '#7a1c1f', gold: '#c9a15a' }
};
