import React from 'react';

interface MediaRendererProps {
    src: string;
    alt: string;
    className?: string;
    style?: React.CSSProperties;
    poster?: string;
    darkSrc?: string; // Optional dark-mode version of an image
    onError?: (e: React.SyntheticEvent<HTMLImageElement | HTMLVideoElement, Event>) => void;
}

const MediaRenderer: React.FC<MediaRendererProps> = ({ src, alt, className, style, poster, darkSrc, onError }) => {
    const isVideo = src.match(/\.(mp4|webm)$/i);

    if (isVideo) {
        return (
            <video
                src={src}
                className={className}
                style={style}
                poster={poster}
                autoPlay
                loop
                muted
                playsInline
                onError={onError}
            />
        );
    }

    if (darkSrc) {
        return (
            <>
                <img src={src} alt={alt} className={`${className ?? ''} theme-img-light`} style={style} />
                <img src={darkSrc} alt={alt} className={`${className ?? ''} theme-img-dark`} style={style} />
            </>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            style={style}
            onError={onError as React.ReactEventHandler<HTMLImageElement>}
        />
    );
};

export default MediaRenderer;
