// loadImage.js
export async function loadImage(imageKey) {
  switch (imageKey) {
    case "snowman":
      return (await import("./images/webP/snowman.webp")).default;
    case "rush":
      return (await import("./images/webP/rush.webp")).default;
    case "people":
      return (await import("./images/webP/people.webp")).default;
    case "people2":
      return (await import("./images/webP/people2.webp")).default;
    case "xcal":
      return (await import("./images/webP/xcal.webp")).default;
    case "hackathon":
      return (await import("./images/webP/hackathon.webp")).default;
    case "galla":
      return (await import("./images/webP/galla.webp")).default;
    default:
      return (await import("./images/webP/snowman.webp")).default;
  }
}
