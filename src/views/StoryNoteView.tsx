import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { stories } from '../data/stories';
import NotFoundView from './NotFoundView';

/**
 * Reusable Tufte-margin standard article layout for quick chart remakes,
 * reviews, and essays. Main column (~64ch) on the left; margin notes
 * (sources, definitions, technical remarks) aligned on the right.
 */
const StoryNoteView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const story = stories.find((s) => s.slug === slug && s.kind === 'tufte');

  if (!story) {
    return <NotFoundView />;
  }

  return (
    <main id="content" className="page">
      <article className="tufte-article">
        <div className="container">
          <p className="tufte-back">
            <Link to="/stories">&larr; All stories</Link>
            <span className="stories-sep" aria-hidden="true">//</span>
            <span>{story.formatLabel}</span>
            <span className="stories-sep" aria-hidden="true">//</span>
            <span>{story.date}</span>
          </p>

          <header className="tufte-head">
            <h1 className="page-title">{story.title}</h1>
            <p className="page-subtitle">{story.subtitle}</p>
          </header>

          <div className="tufte-body">
            {(story.blocks || []).map((block, idx) => (
              <section key={idx} className="tufte-row">
                <div className="tufte-main">
                  {block.heading && <h2>{block.heading}</h2>}
                  {block.paragraphs.map((text, pIdx) => (
                    <p key={pIdx}>{text}</p>
                  ))}
                </div>
                {block.marginNote && (
                  <aside className="tufte-margin" aria-label="Margin note">
                    <p>{block.marginNote}</p>
                  </aside>
                )}
                {block.wideFigure && (
                  <figure className="tufte-wide">
                    <img src={block.wideFigure.src} alt={block.wideFigure.alt} />
                    <figcaption>{block.wideFigure.caption}</figcaption>
                  </figure>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
};

export default StoryNoteView;
