interface Props {
    /** Fill color — must match the background of the section right below this divider. */
    color: string;
}

/**
 * Subtle, organic (non-sine) wave divider. Place as the last child of a
 * `position: relative; overflow: hidden` section, sitting at its bottom edge.
 */
export default function WaveDivider({ color }: Props) {
    return (
        <div
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full leading-none"
            style={{ height: 'clamp(28px, 4vw, 64px)', transform: 'translateY(1px)' }}
            aria-hidden="true"
        >
            <svg viewBox="0 0 1600 80" preserveAspectRatio="none" className="block h-full w-full">
                <path
                    d="M0,32 C 90,18 180,46 300,30 C 420,14 480,44 620,28 C 760,12 840,42 980,26 C 1100,12 1180,40 1300,24 C 1400,14 1480,34 1600,22 L1600,80 L0,80 Z"
                    fill={color}
                />
            </svg>
        </div>
    );
}
