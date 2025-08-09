import React, { useState, useRef, useEffect } from 'react';

export default function Accordion() {
  const [openIndexes, setOpenIndexes] = useState([]);
  const contentRefs = useRef([]);

  const toggle = (index) => {
    setOpenIndexes(
      (prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index) // đóng
          : [...prev, index] // mở
    );
  };

  const data = [
    {
      title: 'HTML',
      content:
        'The HyperText Markup Language or HTML is the standard markup language for documents designed to be displayed in a web browser.',
    },
    {
      title: 'CSS',
      content:
        'Cascading Style Sheets is a style sheet language used for describing the presentation of a document written in a markup language such as HTML or XML.',
    },
    {
      title: 'JavaScript',
      content:
        'JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.',
    },
  ];

  useEffect(() => {
    openIndexes.forEach((index) => {
      const content = contentRefs.current[index];
      if (content) {
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });

    contentRefs.current.forEach((content, index) => {
      if (!openIndexes.includes(index) && content) {
        content.style.maxHeight = '0px';
      }
    });
  }, [openIndexes]);

  return (
    <div className="accordion">
      {data.map((item, index) => (
        <div
          key={index}
          className={`accordion-item ${
            openIndexes.includes(index) ? 'expanded' : ''
          }`}
        >
          <div className="accordion-header" onClick={() => toggle(index)}>
            {item.title}
            <span className="accordion-icon" aria-hidden="true"></span>
          </div>
          <div
            className="accordion-content"
            ref={(el) => (contentRefs.current[index] = el)}
          >
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
}
