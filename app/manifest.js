export default function manifest() {
  return {
    name: "Klinika Dentare Buzëqeshja",
    short_name: "Buzëqeshja",
    description: "Rezervo terminin te dentisti pa telefonatë.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    lang: "sq",
    background_color: "#0b3b45",
    theme_color: "#0b3b45",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
