import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { stories, type StoryFormat } from '../data/stories';

type Filter = 'all' | StoryFormat;

const StoriesView: React.FC = () => {
  const { i18n } = useTranslation();
  const isIcelandic = i18n.language.startsWith('is');
  const [filter, setFilter] = useState<Filter>('all');

  const visible = filter === 'all' ? stories : stories.filter((s) => s.format === filter);

  return (
    <main id="content" className="page">
      <section className="page-head">
        <div className="container">
          <div>
            <p className="kicker">
              {isIcelandic ? 'FYI-Lab // Sögur og greinar' : 'FYI-Lab // Stories & notes'}
            </p>
            <h1 className="page-title">{isIcelandic ? 'Sögur' : 'Stories'}</h1>
            <p className="page-subtitle">
              {isIcelandic
                ? 'Ítarlegar gagnasögur, endurgerðir á gröfum og stuttar hugleiðingar um framsetningu gagna.'
                : 'Interactive deep dives, chart remakes, and notes on making complex research readable.'}
            </p>

            <div className="stories-filter" role="tablist" aria-label="Filter stories">
              {(
                [
                  ['all', isIcelandic ? 'Allt' : 'All'],
                  ['deep-dive', isIcelandic ? 'Ítarlegar sögur' : 'Deep Dives'],
                  ['note', isIcelandic ? 'Stuttar greinar' : 'Notes'],
                ] as const
              ).map(([key, label], idx) => (
                <React.Fragment key={key}>
                  {idx > 0 && <span className="stories-sep" aria-hidden="true">//</span>}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={filter === key}
                    className={filter === key ? 'stories-tab is-active' : 'stories-tab'}
                    onClick={() => setFilter(key)}
                  >
                    {label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="stories-list">
            {visible.map((story) => {
              const url = story.kind === 'standalone' && story.href ? story.href : `/stories/${story.slug}`;
              const thumbEl = story.thumbnail ? (
                story.kind === 'standalone' ? (
                  <a className="story-thumb" href={url} aria-label={story.title}>
                    <img src={story.thumbnail} alt={story.thumbnailAlt || story.title} loading="lazy" />
                  </a>
                ) : (
                  <Link className="story-thumb" to={url} aria-label={story.title}>
                    <img src={story.thumbnail} alt={story.thumbnailAlt || story.title} loading="lazy" />
                  </Link>
                )
              ) : null;

              return (
                <article key={story.slug} className={story.thumbnail ? 'story-row has-thumb' : 'story-row'}>
                  <div className="story-row-copy">
                    <div className="story-meta">
                      <span>{story.date}</span>
                      <span className="stories-sep" aria-hidden="true">//</span>
                      <span className="story-format">{story.formatLabel}</span>
                      <span className="stories-sep" aria-hidden="true">//</span>
                      <span>{story.readingTime}</span>
                    </div>

                    <h2 className="story-title">
                      {story.kind === 'standalone' ? (
                        <a href={url}>{story.title}</a>
                      ) : (
                        <Link to={url}>{story.title}</Link>
                      )}
                    </h2>

                    <p className="story-subtitle">{story.subtitle}</p>

                    <p className="story-topics">
                      {story.topics.map((topic, i) => (
                        <React.Fragment key={topic}>
                          {i > 0 && <span className="stories-sep" aria-hidden="true">//</span>}
                          <span>{topic}</span>
                        </React.Fragment>
                      ))}
                    </p>

                    <div className="story-links">
                      {story.kind === 'standalone' ? (
                        <a className="story-read" href={url}>
                          {isIcelandic ? 'Lesa sögu ->' : 'Read story ->'}
                        </a>
                      ) : (
                        <Link className="story-read" to={url}>
                          {isIcelandic ? 'Lesa grein ->' : 'Read note ->'}
                        </Link>
                      )}

                      {story.pdfLight && (
                        <>
                          <span className="stories-sep" aria-hidden="true">//</span>
                          <a href={story.pdfLight} target="_blank" rel="noopener noreferrer">
                            Light PDF
                          </a>
                        </>
                      )}
                      {story.pdfDark && (
                        <>
                          <span className="stories-sep" aria-hidden="true">//</span>
                          <a href={story.pdfDark} target="_blank" rel="noopener noreferrer">
                            Dark PDF
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                  {thumbEl}
                </article>
              );
            })}

            {visible.length === 0 && (
              <p style={{ color: 'var(--muted)', padding: '24px 0' }}>
                {isIcelandic
                  ? 'Engar stuttar greinar komnar ennþá. Fyrsta endurgerðin er á leiðinni.'
                  : 'No short notes published yet. First chart remake coming soon.'}
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default StoriesView;
