import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQSection() {
  const [query, setQuery] = useState('');
  const filteredFaqs = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    if (!searchTerm) return FAQS;

    return FAQS.filter(({ answer, category, question }) =>
      `${category} ${question} ${answer}`.toLocaleLowerCase().includes(searchTerm),
    );
  }, [query]);

  const categories = [...new Set(FAQS.map(({ category }) => category))];

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-heading">
          <div className="page-mast-kicker">Trademark Guidance</div>
          <h2 className="faq-title" id="faq-title">
            Frequently Asked Questions
          </h2>
          <p className="faq-intro">
            Find clear answers to common questions about trademark search, registration, and
            brand protection.
          </p>
        </div>

        <div className="faq-search-wrap">
          <Search className="faq-search-icon" size={18} aria-hidden="true" />
          <label className="visually-hidden" htmlFor="faq-search">
            Search FAQs
          </label>
          <input
            id="faq-search"
            className="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions and answers..."
          />
        </div>

        <p className="faq-result-count" aria-live="polite">
          Showing {filteredFaqs.length} of {FAQS.length} questions
        </p>

        {filteredFaqs.length > 0 ? (
          <div className="faq-groups">
            {categories.map((category) => {
              const categoryFaqs = filteredFaqs.filter(
                (faq) => faq.category === category,
              );
              if (categoryFaqs.length === 0) return null;

              return (
                <div className="faq-group" key={category}>
                  <h3 className="faq-category">{category}</h3>
                  <div className="faq-list">
                    {categoryFaqs.map(({ answer, question }) => (
                      <details className="faq-item" key={question}>
                        <summary className="faq-question">
                          <span>{question}</span>
                          <span className="faq-toggle" aria-hidden="true" />
                        </summary>
                        <div className="faq-answer">
                          <p>{answer}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="faq-empty" role="status">
            No FAQs match “{query}”. Try a different search term.
          </p>
        )}
      </div>
    </section>
  );
}
