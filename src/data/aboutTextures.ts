import type React from 'react';

export interface AboutTextureOption {
    id: number;
    name: string;
    note: string;
    overlayStyle: React.CSSProperties;
    pageTintStyle?: React.CSSProperties;
}

const NOISE_SVG_FINE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

const NOISE_SVG_PAPER = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='1'/%3E%3C/svg%3E")`;

const NOISE_SVG_WASHI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.035 0.055' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)' opacity='1'/%3E%3C/svg%3E")`;

const CONTOUR_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='640' viewBox='0 0 640 640' fill='none'%3E%3Cpath d='M-40 120 C120 40, 260 220, 440 140 C560 90, 620 150, 680 120' stroke='%2394a3b8' stroke-width='0.9'/%3E%3Cpath d='M-40 165 C140 85, 250 265, 450 185 C570 135, 620 195, 680 165' stroke='%2394a3b8' stroke-width='0.8'/%3E%3Cpath d='M-40 215 C150 135, 240 315, 460 235 C580 185, 620 245, 680 215' stroke='%2394a3b8' stroke-width='0.7'/%3E%3Cpath d='M-40 430 C130 370, 310 510, 490 420 C590 370, 640 410, 690 390' stroke='%2394a3b8' stroke-width='0.85'/%3E%3Cpath d='M-40 480 C140 420, 300 560, 500 470 C600 420, 640 460, 690 440' stroke='%2394a3b8' stroke-width='0.7'/%3E%3C/svg%3E")`;

export const ABOUT_TEXTURES: AboutTextureOption[] = [
    {
        id: 0,
        name: '0 · Baseline (Current)',
        note: 'Untextured default site surface',
        overlayStyle: {},
    },
    {
        id: 1,
        name: '1 · Warm Analog Film Grain',
        note: '3% fine optical grain + subtle warm amber-charcoal wash',
        overlayStyle: {
            backgroundImage: `${NOISE_SVG_FINE}`,
            opacity: 0.045,
            mixBlendMode: 'overlay',
        },
        pageTintStyle: {
            background: 'radial-gradient(ellipse at 50% 0%, rgba(217, 174, 126, 0.06), transparent 65%)',
        },
    },
    {
        id: 2,
        name: '2 · Nordic Linen Paper',
        note: 'Whisper-fine woven cross-hatch textile texture',
        overlayStyle: {
            backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,248,238,0.03) 0px, rgba(255,248,238,0.03) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(255,248,238,0.025) 0px, rgba(255,248,238,0.025) 1px, transparent 1px, transparent 4px)',
            opacity: 0.85,
        },
        pageTintStyle: {
            background: 'linear-gradient(180deg, rgba(196, 168, 134, 0.045) 0%, transparent 55%)',
        },
    },
    {
        id: 3,
        name: '3 · Tufte Micro-Dot Grid',
        note: '24px architectural drafting dots for quiet analytical warmth',
        overlayStyle: {
            backgroundImage: 'radial-gradient(rgba(180, 194, 214, 0.22) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            opacity: 0.55,
        },
    },
    {
        id: 4,
        name: '4 · Soft Hearth Ambient Glow',
        note: 'Gentle warm candlelight top-left radial wash fading to slate',
        overlayStyle: {
            background:
                'radial-gradient(circle at 18% 12%, rgba(235, 180, 120, 0.10) 0%, rgba(235, 180, 120, 0.03) 34%, transparent 65%)',
        },
    },
    {
        id: 5,
        name: '5 · Editorial Cotton Rag',
        note: 'Organic archival cotton paper fiber + soft sepia warmth',
        overlayStyle: {
            backgroundImage: `${NOISE_SVG_PAPER}`,
            opacity: 0.055,
            mixBlendMode: 'soft-light',
        },
        pageTintStyle: {
            background: 'linear-gradient(160deg, rgba(214, 188, 156, 0.07) 0%, rgba(180, 152, 120, 0.02) 60%, transparent 100%)',
        },
    },
    {
        id: 6,
        name: '6 · Nordic Topographic Wash',
        note: 'Ultra-faint elevation contour lines nodding to Alsjá & cartography',
        overlayStyle: {
            backgroundImage: CONTOUR_SVG,
            backgroundSize: '640px 640px',
            opacity: 0.11,
        },
    },
    {
        id: 7,
        name: '7 · Brushed Graphite Slate',
        note: 'Subtle horizontal anodized metal micro-grain (tactile Apple feel)',
        overlayStyle: {
            backgroundImage:
                'repeating-linear-gradient(180deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)',
            opacity: 0.85,
        },
        pageTintStyle: {
            background: 'radial-gradient(ellipse at 50% 18%, rgba(160, 180, 210, 0.06), transparent 70%)',
        },
    },
    {
        id: 8,
        name: '8 · Warm Espresso Vignette',
        note: 'Warm center spotlight with subtly deeper editorial edges',
        overlayStyle: {
            background:
                'radial-gradient(ellipse at 50% 28%, rgba(226, 188, 146, 0.07) 0%, transparent 56%, rgba(8, 10, 14, 0.28) 100%)',
        },
    },
    {
        id: 9,
        name: '9 · Swiss Drafting Hairlines',
        note: 'Quiet vertical column guides + 2% warm grain',
        overlayStyle: {
            backgroundImage: `linear-gradient(90deg, transparent calc(50% - 410px), rgba(160,175,198,0.08) calc(50% - 410px), rgba(160,175,198,0.08) calc(50% - 409px), transparent calc(50% - 409px), transparent calc(50% + 409px), rgba(160,175,198,0.08) calc(50% + 409px), rgba(160,175,198,0.08) calc(50% + 410px), transparent calc(50% + 410px)), ${NOISE_SVG_FINE}`,
            opacity: 0.65,
        },
    },
    {
        id: 10,
        name: '10 · Icelandic Basalt Matte',
        note: 'Mineral stone speckle + cool-warm Atlantic twilight gradient',
        overlayStyle: {
            backgroundImage: `${NOISE_SVG_FINE}`,
            opacity: 0.05,
            mixBlendMode: 'overlay',
        },
        pageTintStyle: {
            background:
                'linear-gradient(180deg, rgba(110, 142, 178, 0.06) 0%, rgba(212, 168, 128, 0.05) 48%, transparent 100%)',
        },
    },
    {
        id: 11,
        name: '11 · Warm Parchment & Signal',
        note: 'Organic cotton paper noise + warm book wash + quiet margin guides (#9 made warm)',
        overlayStyle: {
            backgroundImage: `linear-gradient(90deg, transparent calc(50% - 410px), rgba(218,186,148,0.12) calc(50% - 410px), rgba(218,186,148,0.12) calc(50% - 409px), transparent calc(50% - 409px), transparent calc(50% + 409px), rgba(218,186,148,0.12) calc(50% + 409px), rgba(218,186,148,0.12) calc(50% + 410px), transparent calc(50% + 410px)), ${NOISE_SVG_PAPER}`,
            opacity: 0.55,
            mixBlendMode: 'soft-light',
        },
        pageTintStyle: {
            background:
                'radial-gradient(ellipse at 50% 10%, rgba(224, 186, 142, 0.09) 0%, rgba(196, 158, 118, 0.03) 55%, transparent 100%)',
        },
    },
    {
        id: 12,
        name: '12 · Sunlit Nordic Plaster',
        note: 'Organic soft clay/sand washes with zero grid lines — tactile wall warmth',
        overlayStyle: {
            backgroundImage: `${NOISE_SVG_WASHI}`,
            opacity: 0.06,
            mixBlendMode: 'soft-light',
        },
        pageTintStyle: {
            background:
                'radial-gradient(circle at 22% 16%, rgba(232, 186, 140, 0.11) 0%, transparent 52%), radial-gradient(circle at 82% 58%, rgba(204, 154, 122, 0.08) 0%, transparent 55%)',
        },
    },
    {
        id: 13,
        name: '13 · Handmade Washi Paper',
        note: 'Cloudy organic pulp fibers + soft amber studio paper warmth',
        overlayStyle: {
            backgroundImage: `${NOISE_SVG_WASHI}`,
            opacity: 0.08,
            mixBlendMode: 'overlay',
        },
        pageTintStyle: {
            background:
                'linear-gradient(155deg, rgba(226, 194, 152, 0.085) 0%, rgba(188, 156, 122, 0.03) 50%, rgba(154, 132, 114, 0.04) 100%)',
        },
    },
    {
        id: 14,
        name: '14 · Golden Hour Window Light',
        note: 'Warm diagonal afternoon sunlight + soft 35mm analog grain (least computer-ish)',
        overlayStyle: {
            backgroundImage: `${NOISE_SVG_PAPER}`,
            opacity: 0.05,
            mixBlendMode: 'soft-light',
        },
        pageTintStyle: {
            background:
                'linear-gradient(125deg, rgba(242, 192, 132, 0.11) 0%, rgba(226, 174, 126, 0.045) 36%, transparent 68%)',
        },
    },
];
