import React, { useState } from "react";

export function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(0);

  return (
    <div className="faqAccordion">
      {items.map((item, i) => {
        const isOpen = openId === i;
        const Icon = item.Icon;
        return (
          <div key={item.id} className={`faqItem ${isOpen ? "faqItem--open" : ""}`}>
            <button
              type="button"
              className="faqItemHead"
              onClick={() => setOpenId(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span className="faqItemIcon" aria-hidden>
                <Icon />
              </span>
              <span className="faqItemQ">{item.q}</span>
              <span className="faqItemChevron" aria-hidden>
                {isOpen ? "⌃" : "⌄"}
              </span>
            </button>
            {isOpen && (
              <>
                <div className="faqItemDivider" />
                <div className="faqItemBody">{item.a}</div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
