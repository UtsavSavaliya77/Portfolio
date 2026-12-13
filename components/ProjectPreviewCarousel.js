"use client";

import { useMemo } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import WaterRippleCarousel from "@/components/ui/water-ripple-carousel";

/**
 * Auto-rippling project preview carousel powered by WaterRippleCarousel.
 * Transitions automatically on a loop; clicks pass through to the parent card link.
 */
export default function ProjectPreviewCarousel({
  project,
  staggerIndex = 0,
  intervalMs = 3400,
}) {
  const slides = useMemo(() => {
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      return project.gallery.map((item) => ({
        image: item.src,
        alt: item.alt || project.imageAlt,
      }));
    }

    if (!project.image) return [];

    const list = [
      {
        image: project.image,
        alt: project.imageAlt,
      },
    ];

    if (project.secondaryImage) {
      list.push({
        image: project.secondaryImage,
        alt: project.secondaryImageAlt || project.imageAlt,
      });
    }

    return list;
  }, [
    project.gallery,
    project.image,
    project.imageAlt,
    project.secondaryImage,
    project.secondaryImageAlt,
  ]);

  if (slides.length === 0) {
    return <ProjectVisual visual={project.visual} name={project.name} />;
  }

  const autoplayMs = intervalMs + (staggerIndex % 3) * 750;

  return (
    <div className="relative h-full w-full overflow-hidden select-none">
      <WaterRippleCarousel
        slides={slides}
        height="100%"
        duration={1500}
        strength={0.95}
        autoplay={slides.length > 1 ? autoplayMs : 0}
        overlay={false}
        fit="contain"
        backdrop="#151815"
        clickToAdvance={false}
      />
    </div>
  );
}
