import React from 'react';
import Experience from './Experience';
import Education from './Education';
import { FaFileDownload } from 'react-icons/fa';


const ExperiencesAndEducation = () => {
  return (
    <section className="page-section">
      <h2 className="section-title">Experiência e formação</h2>
      <div className="timeline-grid">
        <h3 className="timeline-section-heading">Experiências</h3>
        <Experience
          role="Auxiliar de Projetista"
          company="Pavan carrocerias"
          duration="Outubro 2024 - Atual"
          description="Detalhamento de montagens e peças no SolidWorks, controle de estoque e apoio em pedidos e orçamentos."
        />
        <Experience
          role="Desenvolvedor Mobile Senior"
          company="SHM Tech"
          duration="Abril 2024 - Setembro 2024"
          description="Desenvolvimento de aplicações em C#, suporte técnico e manutenção de sistemas."
        />
        <Experience
          role="Operador Maquinário"
          company="Pasinado"
          duration="Janeiro 2023 - Fevereiro 2024"
          description="Controle de estoque e despache, operador de empilhadeira."
        />
         <Experience
          role="Auxiliar Administrativo"
          company="Concrerodo"
          duration="Janeiro 2020 - Janeiro 2021"
          description="Emissao de notas, controle de gastos da parte de logistica,e afins necessarios da parte administrativa."
        />
        <h3 className="timeline-section-heading">Formações</h3>
        <Education
          degree="Bacharelado Analise E desenvolvimento de sistemas"
          institution="Universidade De Passo Fundo"
          duration="2023 - Em Andamento"
        />
        <a href="/Andamento_Faculdade" className="button button-secondary education-action">
          <FaFileDownload /> Ver andamento
        </a>
        <Education
          degree="Programação em python do basico ao avançado"
          institution="udemy"
          duration="63,5 horas"
        />
        <a href="/Certificado_Python" className="button button-secondary education-action">
          <FaFileDownload /> Ver certificado
        </a>
        <Education
          degree="Controles DevExpress para Asp.Net WebForms"
          institution="udemy"
          duration="3 horas"
        />
        <a href="/CertificadoDevExpress" className="button button-secondary education-action">
          <FaFileDownload /> Ver certificado
        </a>
      </div>
    </section>
  );
};
export default ExperiencesAndEducation;
