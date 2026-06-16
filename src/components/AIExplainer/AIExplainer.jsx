import React from 'react';
import { Button, Link } from '@carbon/react';
import { Launch } from '@carbon/icons-react';
import './AIExplainer.scss';

export function AIExplainerSecondary({ message = 'AI was used to generate this response' }) {
  return (
    <div className="ai-explainer-secondary">
      <div className="ai-explainer-secondary__bg" />
      <div className="ai-explainer-secondary__aura" />
      <p className="ai-explainer-secondary__message">{message}</p>
      <div className="ai-explainer-secondary__border" />
    </div>
  );
}

export function AIExplainer({
  title = 'Name of feature',
  description = 'High level 1-2 sentence description of how the AI is being used in the UI.',
  howItWorks = [
    { keyword: 'Key word.', description: 'Description of key word.' },
    { keyword: 'Key word.', description: 'Description of key word.' },
    { keyword: 'Key word.', description: 'Description of key word.' },
  ],
  dataTypes = [
    { name: 'Data type 1.', description: "Explain how it's used." },
    { name: 'Data type 2.', description: "Explain how it's used." },
    { name: 'Data type 3.', description: "Explain how it's used." },
  ],
  aiModel = { label: 'granite.13b.v2.instruct', href: '#' },
  additionalDetails = 'Additional information about data used to fine tune and/or train the model',
  trainingDataSet = { label: 'IBM Security data piles', href: '#' },
  onViewDetails,
}) {
  return (
    <div className="ai-explainer">
      {/* Caret lives outside the overflow shell */}
      <div className="ai-explainer__caret-wrapper">
        <svg className="ai-explainer__caret" width="15" height="8" viewBox="0 0 15 8" fill="none">
          <path d="M0.31001 7.60999L7.50001 0.419985L14.69 7.60999H0.31001Z" fill="white" />
        </svg>
        <svg className="ai-explainer__caret-border" width="16" height="8" viewBox="0 0 16 8" fill="none">
          <path d="M16 7.20999H15L8 0.209991L1 7.20999H0" stroke="#78A9FF" />
        </svg>
      </div>

      {/* Shell with overflow for scroll and background containment */}
      <div className="ai-explainer__shell">
        {/* Background layers */}
        <div className="ai-explainer__bg" />
        <div className="ai-explainer__aura" />

        {/* Gradient border overlay */}
        <div className="ai-explainer__gradient-border" />

        {/* Scrollable content */}
        <div className="ai-explainer__scroll-area">
          {/* Section 1: Header */}
          <section className="ai-explainer__section ai-explainer__section--header">
            <p className="ai-explainer__eyebrow">AI explained</p>
            <h2 className="ai-explainer__title">{title}</h2>
            <p className="ai-explainer__description">{description}</p>
          </section>

          {/* Section 2: How it works + Data types */}
          <section className="ai-explainer__section ai-explainer__section--divided">
            <div className="ai-explainer__subsection">
              <p className="ai-explainer__label">How it works</p>
              <ol className="ai-explainer__ordered-list">
                {howItWorks.map((item, i) => (
                  <li key={i} className="ai-explainer__list-item">
                    <strong>{item.keyword}</strong> {item.description}
                  </li>
                ))}
              </ol>
            </div>

            <div className="ai-explainer__subsection">
              <p className="ai-explainer__label">Data types used</p>
              <ul className="ai-explainer__dash-list">
                {dataTypes.map((item, i) => (
                  <li key={i} className="ai-explainer__list-item">
                    <strong>{item.name}</strong> {item.description}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 3: AI model + Additional details */}
          <section className="ai-explainer__section ai-explainer__section--divided">
            <div className="ai-explainer__subsection">
              <p className="ai-explainer__label">AI model</p>
              <Link href={aiModel.href} className="ai-explainer__link" renderIcon={Launch}>
                {aiModel.label}
              </Link>
            </div>
            <div className="ai-explainer__subsection">
              <p className="ai-explainer__label">Additional details</p>
              <p className="ai-explainer__body-text">{additionalDetails}</p>
            </div>
          </section>

          {/* Section 4: Training data set */}
          <section className="ai-explainer__section ai-explainer__section--divided">
            <div className="ai-explainer__subsection">
              <p className="ai-explainer__label">Training data set</p>
              <Link href={trainingDataSet.href} className="ai-explainer__link" renderIcon={Launch}>
                {trainingDataSet.label}
              </Link>
            </div>
          </section>

          {/* Spacer so content isn't hidden behind footer */}
          <div className="ai-explainer__footer-spacer" />
        </div>

        {/* Gradient feather fade above the footer */}
        <div className="ai-explainer__feather" />

        {/* Sticky footer */}
        <div className="ai-explainer__footer">
          <Button kind="primary" size="lg" onClick={onViewDetails} className="ai-explainer__footer-btn">
            View details
          </Button>
        </div>
      </div>
    </div>
  );
}
