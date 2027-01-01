import React from 'react';
import { Link } from 'react-router-dom';
import MediaRenderer from './MediaRenderer';

interface ProjectCardProps {
    title: string;
    description: string;
    imageSrc: string;
    fallbackImageSrc?: string;
    darkImageSrc?: string;
    imageFit?: 'cover' | 'contain';
    link: string;
    tags: string[];
    type?: string;
    layout?: 'standard' | 'wide';
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    description,
    imageSrc,
    fallbackImageSrc,
    darkImageSrc,
    imageFit = 'cover',
    link,
    tags,
    type = "Interactive",
    layout = 'standard'
}) => {
    const isExternal = link.startsWith('http');

    const cardContent = (
        <>
            <MediaRenderer
                src={imageSrc}
                poster={fallbackImageSrc}
                darkSrc={darkImageSrc}
                alt={`${title} preview`}
                className={imageFit === 'contain' ? 'card-image card-image-contain' : 'card-image'}
            />
            <div className="card-top">
                <span className="mono">{type}</span>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {tags.map(tag => (
                        <span key={tag} className="pill">{tag}</span>
                    ))}
                </div>
            </div>
            <h2 className="card-title">{title}</h2>
            <p className="card-body">{description}</p>
        </>
    );

    const cardClass = `card card-with-image ${layout === 'wide' ? 'card-wide' : ''}`;

    return (
        <article className={cardClass} style={layout === 'standard' ? { maxWidth: '340px' } : {}}>
            {isExternal ? (
                <a href={link} className="card-link" target="_blank" rel="noopener noreferrer">
                    {cardContent}
                </a>
            ) : (
                <Link to={link} className="card-link">
                    {cardContent}
                </Link>
            )}
        </article>
    );
};

export default ProjectCard;
