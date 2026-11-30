type PortfolioPhoto = { src: string; alt: string };

const huePortfolio: PortfolioPhoto[] = [
  {
    src: "/images/artists/hue/hue-lion-and-angel.webp",
    alt: "Black and grey lion and winged figure tattoo on the upper arm by HUE"
  },
  {
    src: "/images/artists/hue/hue-traditional-patchwork.webp",
    alt: "Traditional color patchwork tattoos with an eagle, dice, and flowers on the leg by HUE"
  },
  {
    src: "/images/artists/hue/hue-geometric-half-sleeve.webp",
    alt: "Blackwork shoulder and upper-arm tattoo with a turtle and geometric bands by HUE"
  },
  {
    src: "/images/artists/hue/hue-lion-and-clock-sleeve.webp",
    alt: "Three views of a black and grey sleeve with a lion, clock, rose, and anchor by HUE"
  },
  {
    src: "/images/artists/hue/hue-blue-peonies-and-snake.webp",
    alt: "Blue and violet peonies with a black snake in a forearm tattoo by HUE"
  },
  {
    src: "/images/artists/hue/hue-blue-butterfly.webp",
    alt: "Blue and violet butterfly with blue flowers in a forearm tattoo by HUE"
  },
  {
    src: "/images/artists/hue/hue-snake-and-color-leaves.webp",
    alt: "Coiled snake with pink, black, and blue foliage in a forearm tattoo by HUE"
  },
  {
    src: "/images/artists/hue/hue-snake-and-green-leaves.webp",
    alt: "Black snake framed by green and teal leaves on the upper back by HUE"
  },
];

export function getArtistPortfolio(slug: string): readonly PortfolioPhoto[] {
  return slug === "hue" ? huePortfolio : [];
}
