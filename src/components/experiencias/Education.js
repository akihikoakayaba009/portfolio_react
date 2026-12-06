import React from 'react';

const Education = ({ degree, institution, duration }) => {
  return (
    <div className="timeline-card">
      <h3>{degree}</h3>
      <h4>{institution}</h4>
      <p className="duration">{duration}</p>
    </div>
  );
};
export default Education;
