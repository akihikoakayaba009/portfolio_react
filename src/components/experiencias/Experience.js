import React from 'react';

const Experience = ({ role, company, duration, description }) => {
  return (
    <div className="timeline-card">
      <h3>{role}</h3>
      <h4>{company}</h4>
      <p className="duration">{duration}</p>
      <p>{description}</p>
    </div>
  );
};
export default Experience;
