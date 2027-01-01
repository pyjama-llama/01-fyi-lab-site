import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MediaRenderer from '../components/MediaRenderer';

const AboutView: React.FC = () => {
    const { t } = useTranslation();

    const trackRecord = [
        {
            role: t('about.google_role'),
            body: t('about.google_body'),
            logos: [{ name: 'Google Cloud', src: '/logos/c_googlecloud.svg', boost: false }],
        },
        {
            role: t('about.meta_role'),
            body: t('about.meta_body'),
            logos: [{ name: 'Meta', src: '/logos/c_meta.svg', boost: false }],
        },
        {
            role: t('about.vge_role'),
            body: t('about.vge_body'),
            logos: [{ name: 'Vodafone Global Enterprise', src: '/logos/c_vodafone.svg', boost: false }],
        },
        {
            role: t('about.aib_role'),
            body: t('about.aib_body'),
            logos: [{ name: 'AIB', src: '/logos/c_aib.svg', boost: true }],
        },
    ];

    const capabilities = [
        { title: t('about.cap1_title'), body: t('about.cap1_body') },
        { title: t('about.cap2_title'), body: t('about.cap2_body') },
        { title: t('about.cap3_title'), body: t('about.cap3_body') },
        { title: t('about.cap4_title'), body: t('about.cap4_body') },
    ];

    const labProjects = [
        { name: t('about.lab2_name'), stage: t('about.lab2_stage'), body: t('about.lab2_body'), link: '/projects/manifold-one', img: '/images/projects/manifold-one/logo_light.svg', imgDark: '/images/projects/manifold-one/logo_dark.svg', contain: true },
        { name: t('about.lab1_name'), stage: t('about.lab1_stage'), body: t('about.lab1_body'), link: '/projects/alsja-4d', img: '/images/projects/alsja-4d/grindavik_cesium.jpg', imgDark: undefined, contain: false },
    ];

    return (
        <main id="content" className="page" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Subtle Tufte Micro-Dot Grid texture */}
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 0,
                    backgroundImage: 'radial-gradient(rgba(180, 194, 214, 0.22) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                    opacity: 0.55,
                }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
            <section style={{ padding: '72px 0 32px' }}>
                <div className="container" style={{ maxWidth: '820px', margin: '0 auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        <p className="kicker">{t('about.kicker')}</p>
                        <h1 style={{ fontSize: 'clamp(34px, 5vw, 52px)', letterSpacing: '-0.03em', margin: '0 0 18px', lineHeight: 1.08 }}>
                            {t('about.title')}
                        </h1>
                        <p style={{ fontSize: '18px', lineHeight: 1.6, color: 'var(--muted, var(--text))', maxWidth: '64ch', margin: 0 }}>
                            {t('about.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="section" style={{ paddingTop: '12px' }}>
                <div className="container" style={{ maxWidth: '820px', margin: '0 auto' }}>
                    {/* Track Record with Inline Company Logos */}
                    <div style={{ marginBottom: '48px' }}>
                        <p className="kicker" style={{ marginBottom: '14px' }}>{t('about.logos_label')}</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {trackRecord.map((item) => (
                                <div key={item.role} style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '16px',
                                    padding: '18px 20px',
                                    background: 'var(--surface-2)',
                                    border: '1px solid var(--border, rgba(128,128,128,0.18))',
                                    borderRadius: '12px'
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '10px',
                                        width: '40px',
                                        flexShrink: 0,
                                        paddingTop: '2px'
                                    }}>
                                        {item.logos.map((logo) => (
                                            <img
                                                key={logo.name}
                                                src={logo.src}
                                                alt={logo.name}
                                                style={{
                                                    width: '28px',
                                                    height: '28px',
                                                    objectFit: 'contain',
                                                    display: 'block',
                                                    filter: logo.boost ? 'brightness(1.55) saturate(1.15)' : undefined
                                                }}
                                            />
                                        ))}
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 6px', color: 'var(--text)', lineHeight: 1.35 }}>
                                            {item.role}
                                        </h3>
                                        <p style={{ fontSize: '16px', lineHeight: 1.6, margin: 0, color: 'var(--text)', opacity: 0.88 }}>
                                            {item.body}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Capabilities Grid (Balanced 2x2) */}
                    <div style={{ marginBottom: '48px' }}>
                        <h2 style={{ fontSize: '24px', letterSpacing: '-0.02em', margin: '0 0 16px' }}>
                            {t('about.cap_title')}
                        </h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                            gap: '14px'
                        }}>
                            {capabilities.map((cap) => (
                                <div key={cap.title} style={{
                                    padding: '18px 20px',
                                    background: 'var(--surface-2)',
                                    border: '1px solid var(--border, rgba(128,128,128,0.18))',
                                    borderRadius: '12px'
                                }}>
                                    <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 6px', color: 'var(--text)' }}>
                                        {cap.title}
                                    </h3>
                                    <p style={{ fontSize: '16px', lineHeight: 1.6, margin: 0, color: 'var(--text)', opacity: 0.86 }}>
                                        {cap.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* In the Lab — Pre-Seed & Stealth R&D */}
                    <div style={{
                        marginBottom: '48px',
                        paddingTop: '28px',
                        borderTop: '1px solid var(--border, rgba(128,128,128,0.22))'
                    }}>
                        <p className="kicker" style={{ marginBottom: '8px' }}>{t('about.lab_kicker')}</p>
                        <h2 style={{ fontSize: '24px', letterSpacing: '-0.02em', margin: '0 0 20px' }}>
                            {t('about.lab_title')}
                        </h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                            gap: '24px'
                        }}>
                            {labProjects.map((proj) => (
                                <Link key={proj.name} to={proj.link} style={{
                                    display: 'block',
                                    textDecoration: 'none',
                                    paddingTop: '14px',
                                    borderTop: '1px solid var(--border, rgba(128,128,128,0.22))'
                                }}>
                                    <MediaRenderer
                                        src={proj.img}
                                        darkSrc={proj.imgDark}
                                        alt={proj.name}
                                        style={{
                                            width: '100%',
                                            height: '200px',
                                            objectFit: proj.contain ? 'contain' : 'cover',
                                            padding: proj.contain ? '12px' : undefined,
                                            background: proj.contain ? 'var(--surface-2)' : undefined,
                                            borderRadius: 'var(--radius-sm)',
                                            marginBottom: '14px'
                                        }}
                                    />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginBottom: '8px' }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: 'var(--text)' }}>
                                            {proj.name}
                                        </h3>
                                        <span style={{ fontSize: '13px', fontWeight: 500, letterSpacing: '0.01em', color: 'var(--muted, var(--text))', opacity: 0.78, whiteSpace: 'nowrap' }}>
                                            {proj.stage}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '16px', lineHeight: 1.6, margin: 0, color: 'var(--text)', opacity: 0.86 }}>
                                        {proj.body}
                                    </p>
                                </Link>
                            ))}
                        </div>
                        <p style={{ fontSize: '16px', color: 'var(--muted, var(--text))', opacity: 0.82, margin: '18px 0 0' }}>
                            {t('about.lab_note')}
                        </p>
                    </div>

                    {/* Volunteering & Pro Bono */}
                    <div style={{
                        marginBottom: '48px',
                        paddingTop: '28px',
                        borderTop: '1px solid var(--border, rgba(128,128,128,0.22))'
                    }}>
                        <h2 style={{ fontSize: '24px', letterSpacing: '-0.02em', margin: '0 0 12px' }}>
                            {t('about.volunteer_title')}
                        </h2>
                        <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--text)', opacity: 0.88, maxWidth: '66ch', margin: 0 }}>
                            {t('about.volunteer_body')}
                        </p>
                    </div>

                    {/* Outside the Lab — Victor & Max */}
                    <div style={{
                        marginBottom: '48px',
                        paddingTop: '28px',
                        borderTop: '1px solid var(--border, rgba(128,128,128,0.22))'
                    }}>
                        <h2 style={{ fontSize: '24px', letterSpacing: '-0.02em', margin: '0 0 16px' }}>
                            {t('about.life_title')}
                        </h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: '16px',
                            marginBottom: '14px'
                        }}>
                            <div style={{
                                overflow: 'hidden',
                                borderRadius: '12px',
                                border: '1px solid var(--border, rgba(128,128,128,0.18))',
                                aspectRatio: '4 / 5',
                                background: 'var(--surface-2)'
                            }}>
                                <img
                                    src="/images/about/victor-and-max-snow.jpg"
                                    alt="Victor and Max walking in the Icelandic snow"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        objectPosition: 'center 22%',
                                        display: 'block'
                                    }}
                                />
                            </div>
                            <div style={{
                                overflow: 'hidden',
                                borderRadius: '12px',
                                border: '1px solid var(--border, rgba(128,128,128,0.18))',
                                aspectRatio: '4 / 5',
                                background: 'var(--surface-2)'
                            }}>
                                <img
                                    src="/images/about/max-regal-snow.jpg"
                                    alt="Max resting in the snow with his yellow frisbee"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        objectPosition: 'center 42%',
                                        display: 'block'
                                    }}
                                />
                            </div>
                        </div>
                        <p style={{ fontSize: '16px', lineHeight: 1.6, color: 'var(--muted, var(--text))', maxWidth: '64ch', margin: 0 }}>
                            {t('about.life_caption')}
                        </p>
                    </div>

                    {/* Compact Contact CTA */}
                    <div style={{ padding: '32px', background: 'var(--accent)', color: 'var(--bg)', borderRadius: '14px' }}>
                        <h3 style={{ fontSize: '24px', margin: '0 0 10px', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                            {t('about.pitch_title')}
                        </h3>
                        <p style={{ fontSize: '16px', lineHeight: 1.55, margin: '0 0 20px', opacity: 0.92 }}>
                            {t('about.pitch_body')}
                        </p>
                        <a className="button" style={{ background: 'var(--bg)', color: 'var(--accent-2)', border: 'none' }} href="mailto:victor.blaer@fyi-lab.is">
                            {t('about.cta')}
                        </a>
                    </div>
                </div>
            </section>
            </div>
        </main>
    );
};

export default AboutView;
