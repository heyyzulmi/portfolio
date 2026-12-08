import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { geoGraticule, geoMercator, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import { RotateCcw } from 'lucide-react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControlsWithThen,
} from 'motion/react';
import { INDONESIA_GEO } from '../data/indonesiaGeo';
import { UiCopy } from '../data/translations';

type WaypointId = 'jambi' | 'bandung';

interface Waypoint {
  id: WaypointId;
  iata: string;
  city: string;
  lonLat: [number, number];
}

const WAYPOINTS: Record<WaypointId, Waypoint> = {
  jambi: {
    id: 'jambi',
    iata: 'ATQ',
    city: 'Jambi',
    lonLat: [103.61, -1.59],
  },
  bandung: {
    id: 'bandung',
    iata: 'ITB',
    city: 'Bandung',
    lonLat: [107.6104, -6.8909],
  },
};

// Bounding MultiPoints framing Central/Southern Sumatra and West/Central Java
const DESKTOP_CORRIDOR_BOUNDS: GeoPermissibleObjects = {
  type: 'MultiPoint',
  coordinates: [
    [97.4, 0.35],
    [113.4, -8.9],
  ],
};

const COMPACT_CORRIDOR_BOUNDS: GeoPermissibleObjects = {
  type: 'MultiPoint',
  coordinates: [
    [99.2, 0.35],
    [110.4, -8.75],
  ],
};

const DESKTOP_SVG_WIDTH = 720;
const DESKTOP_SVG_HEIGHT = 400;
const COMPACT_SVG_WIDTH = 380;
const COMPACT_SVG_HEIGHT = 350;

// Deterministic boarding-pass barcode bar widths & offsets
const BARCODE_BARS: { x: number; w: number; accent?: boolean }[] = [
  { x: 0, w: 2, accent: true },
  { x: 4, w: 1, accent: true },
  { x: 8, w: 3 },
  { x: 13, w: 1 },
  { x: 17, w: 2 },
  { x: 22, w: 4 },
  { x: 28, w: 1 },
  { x: 32, w: 2 },
  { x: 36, w: 1 },
  { x: 40, w: 3 },
  { x: 46, w: 2 },
  { x: 50, w: 1 },
  { x: 54, w: 4 },
  { x: 60, w: 2 },
  { x: 65, w: 1 },
  { x: 69, w: 3 },
  { x: 75, w: 1 },
  { x: 78, w: 2 },
  { x: 83, w: 3 },
  { x: 89, w: 1 },
  { x: 93, w: 2 },
  { x: 98, w: 4 },
  { x: 105, w: 1 },
  { x: 109, w: 2 },
  { x: 113, w: 1 },
  { x: 117, w: 3 },
  { x: 123, w: 2 },
  { x: 128, w: 1 },
  { x: 132, w: 4 },
  { x: 139, w: 1 },
  { x: 143, w: 2 },
  { x: 148, w: 3 },
  { x: 154, w: 1 },
  { x: 158, w: 2 },
  { x: 163, w: 4 },
  { x: 170, w: 1 },
  { x: 174, w: 2 },
  { x: 179, w: 3 },
  { x: 185, w: 1 },
  { x: 189, w: 2 },
  { x: 194, w: 1 },
  { x: 198, w: 3 },
  { x: 204, w: 2 },
  { x: 209, w: 1 },
  { x: 213, w: 4 },
  { x: 220, w: 2 },
  { x: 225, w: 1 },
  { x: 229, w: 2, accent: true },
  { x: 233, w: 1, accent: true },
];

interface TrajectoryMapSectionProps {
  copy: UiCopy['trajectory'];
}

export function TrajectoryMapSection({ copy }: TrajectoryMapSectionProps) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const isTicketInView = useInView(ticketRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const [selectedWaypoint, setSelectedWaypoint] = useState<WaypointId | null>(null);
  const [replaySeed, setReplaySeed] = useState(0);
  const trailPathRef = useRef<SVGPathElement>(null);
  const planeGroupRef = useRef<SVGGElement>(null);
  const [isCompactMap, setIsCompactMap] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const updateMatch = () => setIsCompactMap(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  const svgWidth = isCompactMap ? COMPACT_SVG_WIDTH : DESKTOP_SVG_WIDTH;
  const svgHeight = isCompactMap ? COMPACT_SVG_HEIGHT : DESKTOP_SVG_HEIGHT;

  const mapGeometry = useMemo(() => {
    const padX = isCompactMap ? 24 : 36;
    const padTop = 28;
    const padBottom = isCompactMap ? 32 : 28;
    const projection = geoMercator().fitExtent(
      [
        [padX, padTop],
        [svgWidth - padX, svgHeight - padBottom],
      ],
      isCompactMap ? COMPACT_CORRIDOR_BOUNDS : DESKTOP_CORRIDOR_BOUNDS
    );

    const pathGenerator = geoPath(projection);
    const landPath = pathGenerator(INDONESIA_GEO) ?? '';
    const graticulePath = pathGenerator(geoGraticule().step([2.5, 2.5])()) ?? '';

    const jambiPt = projection(WAYPOINTS.jambi.lonLat) ?? [294, 100];
    const bandungPt = projection(WAYPOINTS.bandung.lonLat) ?? [442, 297];
    const sumatraLabelPt =
      projection(isCompactMap ? [101.6, -3.2] : [102.5, -2.9]) ?? [252, 149];
    const javaLabelPt =
      projection(isCompactMap ? [109.25, -7.6] : [112.1, -7.75]) ?? [610, 330];

    // Gentle eastward arc over Bangka & the Java Sea between Sumatra and West Java
    const controlPt: [number, number] = [
      (jambiPt[0] + bandungPt[0]) / 2 + (isCompactMap ? 34 : 64),
      (jambiPt[1] + bandungPt[1]) / 2 - (isCompactMap ? 12 : 20),
    ];

    const arcPath = `M ${jambiPt[0].toFixed(2)} ${jambiPt[1].toFixed(2)} Q ${controlPt[0].toFixed(
      2
    )} ${controlPt[1].toFixed(2)} ${bandungPt[0].toFixed(2)} ${bandungPt[1].toFixed(2)}`;

    return {
      landPath,
      graticulePath,
      jambiPt,
      bandungPt,
      sumatraLabelPt,
      javaLabelPt,
      controlPt,
      arcPath,
    };
  }, [isCompactMap, svgHeight, svgWidth]);

  const progressMv = useMotionValue(0);
  const flightOpacityMv = useMotionValue(0);
  const cursorSvgX = useMotionValue(svgWidth / 2);
  const cursorSvgY = useMotionValue(svgHeight / 2);
  const cursorHaloOpacity = useMotionValue(0);
  const isCursorInsideMapRef = useRef(false);
  const haloOpacityAnimRef = useRef<AnimationPlaybackControlsWithThen | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeOpacityAnim: AnimationPlaybackControlsWithThen | null = null;
    let activeProgressAnim: AnimationPlaybackControlsWithThen | null = null;
    let timeoutId: number | null = null;

    const waitMs = (ms: number) =>
      new Promise<void>((resolve) => {
        timeoutId = window.setTimeout(resolve, ms);
      });

    const evaluateCurve = (t: number) => {
      const [x0, y0] = mapGeometry.jambiPt;
      const [cx, cy] = mapGeometry.controlPt;
      const [x2, y2] = mapGeometry.bandungPt;

      const oneMinusT = 1 - t;
      const x = oneMinusT * oneMinusT * x0 + 2 * oneMinusT * t * cx + t * t * x2;
      const y = oneMinusT * oneMinusT * y0 + 2 * oneMinusT * t * cy + t * t * y2;

      const dx = 2 * oneMinusT * (cx - x0) + 2 * t * (x2 - cx);
      const dy = 2 * oneMinusT * (cy - y0) + 2 * t * (y2 - cy);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

      trailPathRef.current?.setAttribute('stroke-dasharray', `${Math.max(0.001, t)} 1`);
      planeGroupRef.current?.setAttribute(
        'transform',
        `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${angle.toFixed(2)})`
      );
    };

    if (prefersReducedMotion) {
      evaluateCurve(0.66);
      flightOpacityMv.set(1);
      return;
    }

    if (!isTicketInView) {
      return;
    }

    const unsubscribe = progressMv.on('change', evaluateCurve);

    const runSequence = async () => {
      // On Replay (or any restart while visible), fade out gracefully before resetting to Jambi
      if (flightOpacityMv.get() > 0.02) {
        activeOpacityAnim = animate(flightOpacityMv, 0, {
          duration: 0.38,
          ease: 'easeInOut',
        });
        await activeOpacityAnim;
        if (cancelled) return;
      }

      while (!cancelled) {
        progressMv.set(0);
        evaluateCurve(0);

        activeOpacityAnim = animate(flightOpacityMv, 1, {
          duration: 0.5,
          ease: 'easeOut',
        });
        activeProgressAnim = animate(progressMv, 1, {
          duration: 3.4,
          ease: [0.22, 1, 0.36, 1],
        });

        await Promise.all([activeOpacityAnim, activeProgressAnim]);
        if (cancelled) return;

        // Brief arrival dwell at Bandung before fading out
        await waitMs(1150);
        if (cancelled) return;

        activeOpacityAnim = animate(flightOpacityMv, 0, {
          duration: 0.55,
          ease: 'easeInOut',
        });
        await activeOpacityAnim;
        if (cancelled) return;

        await waitMs(220);
      }
    };

    void runSequence();

    return () => {
      cancelled = true;
      activeOpacityAnim?.stop();
      activeProgressAnim?.stop();
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      unsubscribe();
    };
  }, [flightOpacityMv, isTicketInView, mapGeometry, prefersReducedMotion, progressMv, replaySeed]);

  function handleSelectWaypoint(id: WaypointId) {
    setSelectedWaypoint((prev) => (prev === id ? null : id));
  }

  function handleMapPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const svgX = ((e.clientX - rect.left) / rect.width) * svgWidth;
    const svgY = ((e.clientY - rect.top) / rect.height) * svgHeight;
    cursorSvgX.set(svgX);
    cursorSvgY.set(svgY);

    if (!isCursorInsideMapRef.current) {
      isCursorInsideMapRef.current = true;
      haloOpacityAnimRef.current?.stop();
      haloOpacityAnimRef.current = animate(cursorHaloOpacity, 1, {
        duration: 0.22,
        ease: 'easeOut',
      });
    }
  }

  function handleMapPointerLeave() {
    isCursorInsideMapRef.current = false;
    haloOpacityAnimRef.current?.stop();
    haloOpacityAnimRef.current = animate(cursorHaloOpacity, 0, {
      duration: 0.28,
      ease: 'easeOut',
    });
  }

  return (
    <section id="trajectory" className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 md:py-10">
      <motion.div
        ref={ticketRef}
        data-reveal="border"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="liquid-glass boarding-pass-shape relative overflow-hidden rounded-[12px]"
      >
        {/* Proximity-Lit Orng Border Tracing the Semicircular Ticket Cutouts */}
        <div
          aria-hidden="true"
          className="boarding-pass-notch-border pointer-events-none absolute inset-0 z-[36]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_304px]">
          {/* Main Boarding Pass (Left) */}
          <div className="flex flex-col bg-[#151518]/50">
            {/* Continuous Airline Ticket Header Band */}
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-b border-white/[0.09] bg-gradient-to-r from-[#EC5B2B]/[0.14] via-[#EC5B2B]/[0.04] to-transparent px-4 py-3.5 sm:px-8 lg:h-[74px] lg:pr-10">
              <div className="order-1 flex items-center gap-3 sm:gap-3.5">
                <span className="font-display text-2xl font-bold tracking-[-0.03em] text-[#FFF7F1] sm:text-3xl">
                  ATQ
                </span>

                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-[1px] w-6 border-t border-dashed border-white/25 sm:w-10" />
                  <svg width="16" height="16" viewBox="-11 -10 21 20" className="text-[#EC5B2B]">
                    <path
                      d="M 8 0 L 2.5 -1.6 L -3.5 -8.5 L -5.5 -8.5 L -2 -1.4 L -6.8 -1 L -8.6 -3.6 L -10 -3.6 L -8.8 0 L -10 3.6 L -8.6 3.6 L -6.8 1 L -2 1.4 L -5.5 8.5 L -3.5 8.5 L 2.5 1.6 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="h-[1px] w-6 border-t border-dashed border-white/25 sm:w-10" />
                </div>

                <span className="font-display text-2xl font-bold tracking-[-0.03em] text-[#FFF7F1] sm:text-3xl">
                  ITB
                </span>
              </div>

              <p className="order-3 w-full text-xs font-bold text-[#8A8A8A] tabular-nums sm:order-2 sm:w-auto">
                {copy.routeDistanceLabel}
                <span className="mx-2 text-[#EC5B2B]" aria-hidden="true">
                  ·
                </span>
                {copy.distanceText}
              </p>

              <button
                type="button"
                onClick={() => setReplaySeed((s) => s + 1)}
                className="group order-2 inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#141414]/85 px-3.5 py-2 font-display text-xs font-bold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/50 hover:bg-[#1E1E1E] active:translate-y-0 active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer sm:order-3 sm:ml-auto"
                aria-label={copy.replayAria}
              >
                <RotateCcw
                  className="h-3.5 w-3.5 text-[#EC5B2B] transition-transform duration-200 group-hover:-rotate-45 group-active:-rotate-90"
                  aria-hidden="true"
                />
                <span>{copy.replayLabel}</span>
              </button>
            </div>

            {/* Map Body */}
            <div className="p-3 sm:p-7 lg:pr-10">

            {/* Cropped Sumatra-to-Java Flight Corridor Map */}
            <div
              onPointerMove={handleMapPointerMove}
              onPointerLeave={handleMapPointerLeave}
              className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0B0D]"
            >
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="block h-auto w-full select-none"
                role="img"
                aria-label={copy.mapAria}
              >
                <defs>
                  <linearGradient id="flight-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FAB387" />
                    <stop offset="55%" stopColor="#EC5B2B" />
                    <stop offset="100%" stopColor="#EE7948" />
                  </linearGradient>
                  <radialGradient id="route-ambient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(236, 91, 43, 0.16)" />
                    <stop offset="48%" stopColor="rgba(236, 91, 43, 0.05)" />
                    <stop offset="100%" stopColor="rgba(236, 91, 43, 0)" />
                  </radialGradient>
                </defs>

                {/* Cartographic 2.5° Graticule */}
                <path
                  d={mapGeometry.graticulePath}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.035)"
                  strokeWidth={0.7}
                />

                {/* Interactive Orng Halo Behind Map Following Cursor */}
                <motion.circle
                  cx={cursorSvgX}
                  cy={cursorSvgY}
                  r={isCompactMap ? 120 : 160}
                  fill="url(#route-ambient)"
                  style={{ opacity: cursorHaloOpacity, pointerEvents: 'none' }}
                />

                {/* Sumatra & Java Landmasses */}
                <path
                  d={mapGeometry.landPath}
                  fill="#18181B"
                  stroke="rgba(255, 255, 255, 0.17)"
                  strokeWidth={0.95}
                  strokeLinejoin="round"
                />

                {/* Subtle Geographic Island Context Labels */}
                <text
                  x={mapGeometry.sumatraLabelPt[0]}
                  y={mapGeometry.sumatraLabelPt[1]}
                  textAnchor="middle"
                  fill="rgba(255, 255, 255, 0.24)"
                  fontSize={isCompactMap ? 9 : 10}
                  fontWeight="700"
                  letterSpacing="0.16em"
                  style={{ fontFamily: 'Open Sauce Sans, sans-serif' }}
                >
                  {copy.sumatraLabel}
                </text>
                <text
                  x={mapGeometry.javaLabelPt[0]}
                  y={mapGeometry.javaLabelPt[1]}
                  textAnchor="middle"
                  fill="rgba(255, 255, 255, 0.24)"
                  fontSize={isCompactMap ? 9 : 10}
                  fontWeight="700"
                  letterSpacing="0.16em"
                  style={{ fontFamily: 'Open Sauce Sans, sans-serif' }}
                >
                  {copy.javaLabel}
                </text>

                {/* Base Dashed Flight Guide */}
                <path
                  d={mapGeometry.arcPath}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.18)"
                  strokeWidth={1.35}
                  strokeDasharray="4 5"
                />

                {/* Active Orng Flight Trail Synchronized With Plane & Fade */}
                <motion.g style={{ opacity: flightOpacityMv }}>
                  <path
                    ref={trailPathRef}
                    d={mapGeometry.arcPath}
                    fill="none"
                    stroke="url(#flight-arc-grad)"
                    strokeWidth={2.25}
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="0.001 1"
                  />
                </motion.g>

                {/* Point A: Jambi */}
                <g
                  transform={`translate(${mapGeometry.jambiPt[0]}, ${mapGeometry.jambiPt[1]})`}
                  onClick={() => handleSelectWaypoint('jambi')}
                  className="cursor-pointer"
                >
                  <circle r={18} fill="transparent" />
                  <circle
                    r={9.5}
                    fill="rgba(236, 91, 43, 0.14)"
                    stroke="#EC5B2B"
                    strokeWidth={selectedWaypoint === 'jambi' ? 2 : 1.25}
                  />
                  <circle r={3.6} fill="#FFF7F1" />
                  <text
                    x={isCompactMap ? -14 : -16}
                    y={-8}
                    textAnchor="end"
                    fill="#FFF7F1"
                    fontSize={isCompactMap ? 13.5 : 13}
                    fontWeight="700"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Jambi
                  </text>
                  <text
                    x={isCompactMap ? -14 : -16}
                    y={7}
                    textAnchor="end"
                    fill="#8A8A8A"
                    fontSize={isCompactMap ? 10.5 : 10}
                    fontWeight="700"
                    style={{ fontFamily: 'Open Sauce Sans, sans-serif' }}
                  >
                    SMA Attaufiq
                  </text>
                </g>

                {/* Point B: Bandung / ITB */}
                <g
                  transform={`translate(${mapGeometry.bandungPt[0]}, ${mapGeometry.bandungPt[1]})`}
                  onClick={() => handleSelectWaypoint('bandung')}
                  className="cursor-pointer"
                >
                  <circle r={18} fill="transparent" />
                  <circle
                    r={10.5}
                    fill="rgba(236, 91, 43, 0.2)"
                    stroke="#FAB387"
                    strokeWidth={selectedWaypoint === 'bandung' ? 2 : 1.25}
                  />
                  <circle r={4} fill="#EC5B2B" />
                  <text
                    x={isCompactMap ? -15 : 17}
                    y={-5}
                    textAnchor={isCompactMap ? 'end' : 'start'}
                    fill="#FFF7F1"
                    fontSize={isCompactMap ? 13.5 : 13}
                    fontWeight="700"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    Bandung
                  </text>
                  <text
                    x={isCompactMap ? -15 : 17}
                    y={10}
                    textAnchor={isCompactMap ? 'end' : 'start'}
                    fill="#FAB387"
                    fontSize={isCompactMap ? 10.5 : 10}
                    fontWeight="700"
                    style={{ fontFamily: 'Open Sauce Sans, sans-serif' }}
                  >
                    Institut Teknologi Bandung
                  </text>
                </g>

                {/* Animated Aircraft Silhouette */}
                <motion.g style={{ opacity: flightOpacityMv, pointerEvents: 'none' }}>
                  <g
                    ref={planeGroupRef}
                    transform={`translate(${mapGeometry.jambiPt[0]}, ${mapGeometry.jambiPt[1]})`}
                  >
                    <circle r={14} fill="rgba(236, 91, 43, 0.15)" />
                    <path
                      d="M 8.5 0 L 2.5 -1.7 L -3.5 -9 L -5.8 -9 L -2 -1.5 L -7.2 -1 L -9 -3.8 L -10.6 -3.8 L -9.2 0 L -10.6 3.8 L -9 3.8 L -7.2 1 L -2 1.5 L -5.8 9 L -3.5 9 L 2.5 1.7 Z"
                      fill="#FFF7F1"
                      stroke="#EC5B2B"
                      strokeWidth="0.65"
                      strokeLinejoin="round"
                    />
                  </g>
                </motion.g>
              </svg>

              {/* Soft Edge Vignette Dissolving Cropped Island Borders Into Sea */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_18px_#0B0B0D]"
              />
            </div>
            </div>
          </div>

          {/* Tear-Off Boarding Stub (Right) */}
          <div className="relative flex flex-col bg-[#0D0D10]/85">
            {/* Desktop Vertical Perforation Seam + Cutout Rim + Punched Holes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 z-[35] hidden lg:block"
            >
              {/* Specular rim rings hugging the 18px CSS-masked semicircular notches */}
              <span className="absolute -top-[19px] -left-[19px] h-[38px] w-[38px] rounded-full border border-white/[0.11]" />
              <span className="absolute -bottom-[19px] -left-[19px] h-[38px] w-[38px] rounded-full border border-white/[0.11]" />

              {/* Vertical dashed tear guide */}
              <span className="absolute top-5 bottom-5 left-0 border-l-[1.5px] border-dashed border-white/[0.24]" />

              {/* Prominent physical perforation punch holes along the tear line */}
              <div className="absolute top-7 bottom-7 -left-[4px] flex flex-col items-center justify-between">
                {Array.from({ length: 14 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-[8px] w-[8px] rounded-full border border-white/[0.22] bg-[#0A0A0A] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95)]"
                  />
                ))}
              </div>
            </div>

            {/* Mobile Horizontal Perforation Seam + Cutouts + Punched Holes */}
            <div aria-hidden="true" className="pointer-events-none relative h-0 lg:hidden">
              <span className="absolute -top-4 -left-4 z-[35] h-8 w-8 rounded-full border border-white/[0.16] bg-[#0A0A0A]" />
              <span className="absolute -top-4 -right-4 z-[35] h-8 w-8 rounded-full border border-white/[0.16] bg-[#0A0A0A]" />
              <span className="absolute inset-x-4 top-0 z-[34] border-t-[1.5px] border-dashed border-white/[0.24]" />
              <div className="absolute inset-x-7 -top-[4px] z-[35] flex items-center justify-between">
                {Array.from({ length: 14 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-[8px] w-[8px] rounded-full border border-white/[0.22] bg-[#0A0A0A] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95)]"
                  />
                ))}
              </div>
            </div>

            {/* Stub Header Band (Aligned With Main Pass Header) */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.09] bg-gradient-to-r from-transparent to-[#EC5B2B]/[0.11] px-4 py-3.5 pt-6 sm:px-7 lg:h-[74px] lg:pt-3.5 lg:pl-9">
              <div>
                <p className="text-[11px] font-bold text-[#EC5B2B]">{copy.stubSubtitle}</p>
                <p className="font-display text-lg font-bold tracking-[-0.02em] text-[#FFF7F1]">
                  ATQ → ITB
                </p>
              </div>
              <span className="text-xs font-bold text-[#8A8A8A] tabular-nums">STEI-K</span>
            </div>

            {/* Stub Body */}
            <div className="flex flex-1 flex-col justify-between gap-5 p-4 sm:p-7 lg:pl-9">
              {/* Passenger, Flight Number & Seat */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-[#8A8A8A]">{copy.passengerLabel}</p>
                  <p className="mt-0.5 font-display text-base font-bold tracking-[-0.015em] text-[#FFF7F1]">
                    Zulmi
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#8A8A8A]">{copy.flightLabel}</p>
                    <p className="mt-0.5 font-display text-base font-bold tracking-[-0.015em] text-[#FFF7F1] tabular-nums">
                      F2011
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#8A8A8A]">{copy.seatLabel}</p>
                    <p className="mt-0.5 font-display text-base font-bold tracking-[-0.015em] text-[#FAB387] tabular-nums">
                      10A
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Waypoint Controls */}
              <div className="flex flex-col gap-3.5 border-y border-white/[0.07] py-4">
                {(['jambi', 'bandung'] as const).map((key) => {
                  const wp = WAYPOINTS[key];
                  const isSelected = selectedWaypoint === key;
                  const wpCode = key === 'jambi' ? copy.pointACode : copy.pointBCode;
                  const wpSubtitle = key === 'jambi' ? copy.pointASubtitle : copy.pointBSubtitle;
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => handleSelectWaypoint(wp.id)}
                      className="group flex items-start justify-between gap-3 text-left transition-all duration-150 hover:translate-x-0.5 active:scale-[0.985] cursor-pointer"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#FAB387]">{wpCode}</p>
                        <p className="mt-0.5 font-display text-sm font-bold tracking-[-0.015em] text-[#FFF7F1] transition-colors group-hover:text-[#EC5B2B]">
                          {wp.city} ({wp.iata})
                        </p>
                        <p
                          className={`mt-0.5 text-xs font-semibold transition-colors ${
                            isSelected ? 'text-[#FFF7F1]' : 'text-[#CCCCCC]'
                          }`}
                        >
                          {wpSubtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Ticket Vector Barcode */}
              <div>
                <svg
                  viewBox="0 0 234 40"
                  preserveAspectRatio="none"
                  className="h-9 w-full opacity-90"
                  aria-hidden="true"
                >
                  {BARCODE_BARS.map((bar) => (
                    <rect
                      key={bar.x}
                      x={bar.x}
                      y={0}
                      width={bar.w}
                      height={40}
                      rx={0.5}
                      fill={bar.accent ? '#EC5B2B' : 'rgba(255, 247, 241, 0.78)'}
                    />
                  ))}
                </svg>
                <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-[#8A8A8A] tabular-nums">
                  <span>ATQ · ITB</span>
                  <span>F2011 · 10A</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
