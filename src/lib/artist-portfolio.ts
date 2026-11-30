type PortfolioPhoto = { src: string; alt: string; title: string; style: string };

const huePortfolio: PortfolioPhoto[] = [
  {
    src: "/images/artists/hue/hue-lion-and-angel.webp",
    title: "Lion and winged figure",
    style: "black and grey realism",
    alt: "Black and grey lion and winged figure tattoo on the upper arm by HUE"
  },
  {
    src: "/images/artists/hue/hue-traditional-patchwork.webp",
    title: "Traditional patchwork",
    style: "traditional color",
    alt: "Traditional color patchwork tattoos with an eagle, dice, and flowers on the leg by HUE"
  },
  {
    src: "/images/artists/hue/hue-geometric-half-sleeve.webp",
    title: "Geometric half sleeve",
    style: "geometric blackwork",
    alt: "Blackwork shoulder and upper-arm tattoo with a turtle and geometric bands by HUE"
  },
  {
    src: "/images/artists/hue/hue-lion-and-clock-sleeve.webp",
    title: "Lion and clock sleeve",
    style: "black and grey realism",
    alt: "Three views of a black and grey sleeve with a lion, clock, rose, and anchor by HUE"
  },
  {
    src: "/images/artists/hue/hue-blue-peonies-and-snake.webp",
    title: "Blue peonies and snake",
    style: "color illustration",
    alt: "Blue and violet peonies with a black snake in a forearm tattoo by HUE"
  },
  {
    src: "/images/artists/hue/hue-blue-butterfly.webp",
    title: "Blue butterfly",
    style: "color illustration",
    alt: "Blue and violet butterfly with blue flowers in a forearm tattoo by HUE"
  },
  {
    src: "/images/artists/hue/hue-snake-and-color-leaves.webp",
    title: "Snake and color leaves",
    style: "color illustration",
    alt: "Coiled snake with pink, black, and blue foliage in a forearm tattoo by HUE"
  },
  {
    src: "/images/artists/hue/hue-snake-and-green-leaves.webp",
    title: "Snake and green leaves",
    style: "color illustration",
    alt: "Black snake framed by green and teal leaves on the upper back by HUE"
  },
];

export function getArtistPortfolio(slug: string): readonly PortfolioPhoto[] {
  return slug === "hue" ? huePortfolio : [];
}
