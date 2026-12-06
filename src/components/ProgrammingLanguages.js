import React from 'react';
import Accordion from './Accordion';
const SkillsSection = () => {
    return (
        <section id="habilidades" className="page-section">
            <h2 className="section-title">Habilidades</h2>
            <div className="skills-layout">
                <div className="skill-panel">
                    <Accordion title="Linguagens de programação">
                        <ul className="tag-list">
                            {['JavaScript', 'C#', 'PHP', 'ASP.NET'].map((item) => <li className="tag" key={item}>{item}</li>)}
                        </ul>
                    </Accordion>
                    <Accordion title="Frameworks">
                        <ul className="tag-list">
                            {['React.js', 'Node.js', 'Ionic', '.NET MAUI'].map((item) => <li className="tag" key={item}>{item}</li>)}
                        </ul>
                    </Accordion>
                </div>
                <div className="skill-panel">
                    <Accordion title="Banco de dados">
                        <ul className="tag-list">
                            {['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite'].map((item) => <li className="tag" key={item}>{item}</li>)}
                        </ul>
                    </Accordion>
                    <Accordion title="Softwares">
                        <ul className="tag-list">
                            {['SolidWorks', 'AutoCAD', 'Sony Vegas', 'Adobe After Effects'].map((item) => <li className="tag" key={item}>{item}</li>)}
                        </ul>
                    </Accordion>
                </div>
                <div className="skill-panel skill-panel-full">
                    <h3>Línguas</h3>
                    <ul className="tag-list">
                        {['Português - Nativo', 'Inglês - Intermediário', 'Japonês - Intermediário'].map((item) => <li className="tag" key={item}>{item}</li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
};
export default SkillsSection;
