import React, { useState } from 'react';

const Filters = ({ selectedCategories, onCategoryChange }) => {
  const [openSections, setOpenSections] = useState({
    idealFor: true,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Define reusable options
  const options = [
    { value: "all", label: "All" },
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
    { value: "baby & kids", label: "Baby & Kids" },
  ];

  // Mock data for Raw Materials tags
  const rawMaterialsTags = ["P", "O", "4"];

  return (
    <aside className="filters">
      {/* Customizable Section */}
      <div className="filter-section customizable">
        <label>
          <input type="checkbox" />
          <span>Customizable</span>
        </label>
      </div>

      {/* Reusable Filter Sections */}
      {[
        "idealFor",
        "occasion",
        "work",
        "fabric",
        "segment",
        "suitableFor",
        "pattern"
      ].map((section) => (
        <div key={section} className="filter-section">
          <div className="section-header" onClick={() => toggleSection(section)}>
            <h3>{section.replace(/([A-Z])/g, ' $1').trim().toUpperCase()}</h3>
            <span className={`toggle-icon ${openSections[section] ? 'up' : 'down'}`}>
              {openSections[section] ? '▲' : '▼'}
            </span>
          </div>
          {openSections[section] && (
            <div className="section-content">
              {options.map((opt, index) => (
                <div className="option" key={opt.value}>
                  {index === 0 ? (
                    <label>
                      <input
                        type="radio"
                        name={section}
                        defaultChecked
                      />
                      <span>{opt.label}</span>
                    </label>
                  ) : (
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(opt.value)}
                        onChange={() => onCategoryChange(opt.value)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  )}
                </div>
              ))}
              <div className="option unselect-all">
                <a href="#unselect" onClick={(e) => {
                  e.preventDefault();
                  // This would reset all checkboxes in this section if needed
                  // For now, it's a placeholder
                }}>
                  Unselect all
                </a>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Raw Materials Section with Tags */}
      <div className="filter-section">
        <div className="section-header" onClick={() => toggleSection("rawMaterials")}>
          <h3>RAW MATERIALS</h3>
          <span className={`toggle-icon ${openSections.rawMaterials ? 'up' : 'down'}`}>
            {openSections.rawMaterials ? '▲' : '▼'}
          </span>
        </div>
        {openSections.rawMaterials && (
          <div className="section-content">
            {options.map((opt, index) => (
              <div className="option" key={opt.value}>
                {index === 0 ? (
                  <label>
                    <input
                      type="radio"
                      name="rawMaterials"
                      defaultChecked
                    />
                    <span>{opt.label}</span>
                  </label>
                ) : (
                  <label>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(opt.value)}
                      onChange={() => onCategoryChange(opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                )}
              </div>
            ))}
          </div>
        )}
        {/* Pink Tags */}
        <div className="raw-materials-tags">
          {rawMaterialsTags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Filters;