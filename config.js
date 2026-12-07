// Voxover plans and credits. 1 credit = 1 character of script.
// Used by both the website (app.js) and the credit server (server.js).
//
// Gumroad setup: create ONE membership product (monthly) with five tiers named exactly
// Starter, Creator, Pro, Studio and Business, and turn on "Generate a unique license key".
// Paste the product ID below, and the product link in gumroadUrl.
// (You can also use one product per plan: then fill productId and url on each plan.)
export const CONFIG = {
  gumroadProductId: "",   // e.g. "SDGgCnivv6gTTHfVRfUBxQ=="
  gumroadUrl: "",         // e.g. "https://yourname.gumroad.com/l/voxover"

  // Free plan: credits every calendar month, no account needed
  freeCredits: 1000,
  // Free credits shared by everyone on one internet connection per month (stops endless resets)
  freeCreditsPerNetwork: 5000,

  plans: [
    { id: "starter",  name: "Starter",  price: "$4.99", cents: 499,   credits: 10000 },
    { id: "creator",  name: "Creator",  price: "$9.99", cents: 999,   credits: 30000, popular: true },
    { id: "pro",      name: "Pro",      price: "$25",   cents: 2500,  credits: 100000 },
    { id: "studio",   name: "Studio",   price: "$89",   cents: 8900,  credits: 500000 },
    { id: "business", name: "Business", price: "$159",  cents: 15900, credits: 1000000 }
  ],

  // How many browsers one license key can activate
  maxDevices: 3,
  // Leave empty when the site and the credit server are on the same address
  apiBase: ""
};
