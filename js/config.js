/* Quest for the Four Lanterns: settings you can change.
   To change the password, open tools/set-password.html in a browser,
   type your new password, and paste the line it gives you below. */
window.LQ_CONFIG = {
  // SHA-256 of "lq:" + password. Default password: lantern
  passwordHash: "a967a0ae0f8737bbab3c2267716d289da623ab2a05da74f43c8a757eab1491cc",

  // Questions per session
  tryLength: 6,
  trialLength: 8,
  stretchLength: 6,
  guardianLength: 10,
  dailyLength: 8,

  // Correct answers needed to pass
  trialPassMark: 6,     // out of trialLength
  stretchPassMark: 5,   // out of stretchLength
  guardianPassMark: 8,  // out of guardianLength

  // Shown in the parent corner only
  naplanStart: "2027-03-10"
};
