export const artworks = [
  {
    "file": "file_00000000a8c8821298a73addbb533846.png",
    "title": "Ember Kitchen — Signature Ember Burger"
  },
  {
    "file": "file_000000007b048211ade9a55d5295ed87.png",
    "title": "Ember Café — Burgers Brewed Better"
  },
  {
    "file": "file_0000000027b4821190519f92b477b28a.png",
    "title": "Acre & Stone — Find Your Next Address"
  },
  {
    "file": "file_00000000e67c82129095d4150a11aa75.png",
    "title": "Acre & Stone — Modern Living Elevated"
  },
  {
    "file": "file_00000000187c82119facde5b80c17890.png",
    "title": "Acre & Stone — Modern Homes, Timeless Value"
  },
  {
    "file": "file_00000000033481faa4f021f228dd9915.png",
    "title": "Vexora Audio — Pulse 7 Wireless Headphones"
  }
];export const category=(title:string)=>title.startsWith('Ember')?'Food & Beverage':title.startsWith('Acre')?'Real Estate':'E-commerce';