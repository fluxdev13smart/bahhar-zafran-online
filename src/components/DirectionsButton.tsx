import { Button } from "@/components/ui/button";
import { shop } from "@/content";

/** The pop-up paper map button. */
const DirectionsButton = ({ label }: { label: string }) => (
  <div className="map-btn-wrapper" dir="ltr">
    <Button asChild className="map-btn h-auto">
      <a href={shop.directions} target="_blank" rel="noopener noreferrer">{label}</a>
    </Button>
    <span className="pinpoint" />
    <div className="map-container" aria-hidden="true">
      <div className="map fold-3" />
      <div className="map fold-1" />
      <div className="map" />
      <div className="map fold-2" />
      <div className="map fold-4" />
    </div>
    <svg width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="land">
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="8" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="180" />
      </filter>
    </svg>
  </div>
);

export default DirectionsButton;
