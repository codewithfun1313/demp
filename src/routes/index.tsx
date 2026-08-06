import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "EstateVista Properties — Luxury Homes & Commercial Real Estate" },
      {
        name: "description",
        content:
          "Buy, sell and rent premium homes, villas, apartments and commercial space with EstateVista Properties.",
      },
      { property: "og:title", content: "EstateVista Properties" },
      {
        property: "og:description",
        content: "Find a place you'll love to call home — premium listings across six districts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  // The site is a standalone static build served from /estatevista/
  useEffect(() => {
    window.location.replace("/estatevista/index.html");
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">
        Opening <a href="/estatevista/index.html">EstateVista Properties</a>…
      </p>
    </div>
  );
}
