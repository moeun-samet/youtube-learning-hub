import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SAMET Academy — រៀនសរសេរកូដ និងបច្ចេកវិទ្យា",
    short_name: "SAMET Academy",
    description:
      "កម្មវិធីសិក្សាពីវីដេអូ YouTube ឆានែល @Samet99448",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
