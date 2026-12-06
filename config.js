// Voxover settings. After you create the two membership products on Gumroad,
// paste each product's ID and page link below.
export const CONFIG = {
  plans: {
    pro: {
      name: "Pro",
      price: "$4.99",
      gumroadProductId: "",   // e.g. "SDGgCnivv6gTTHfVRfUBxQ=="
      gumroadUrl: "",         // e.g. "https://yourname.gumroad.com/l/voxover-pro"
      charLimit: 5000,        // characters per voiceover (0 = no limit)
      myVoices: 5             // saved custom voices (0 = no limit)
    },
    unlimited: {
      name: "Unlimited",
      price: "$9.99",
      gumroadProductId: "",
      gumroadUrl: "",
      charLimit: 0,
      myVoices: 0
    }
  },
  // Free plan limit per voiceover
  freeCharLimit: 1000,
  // How many browsers one license key can activate
  maxDevices: 3
};
