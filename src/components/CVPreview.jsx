

import React from 'react';

const CVPreview = ({ data }) => {
  const skillsArray = Array.isArray(data.skills)
    ? data.skills.filter(Boolean)
    : data.skills
      ? data.skills.split(',').map(skill => skill.trim()).filter(Boolean)
      : [];

  return (
    <div className="cv-paper">
      <div className="cv-header">
        {data.photo ? (
          <img src={data.photo} alt="Profile" className="profile-img" />
        ) : (
          <div className="profile-placeholder">
            {data.fullName ? data.fullName.charAt(0).toUpperCase() : '?'}
          </div>
        )}
        <div className="header-text">
          <h1>{data.fullName || 'Your Full Name'}</h1>
          <h3>{data.jobTitle || 'Your Job Title'}</h3>
          <div className="header-meta">
            {data.email && <span>📧 {data.email}</span>}
            {data.phone && <span>📞 {data.phone}</span>}
            {data.linkedin && <span>🔗 {data.linkedin.replace('https://', '')}</span>}
            {data.portfolio && <span>🌐 {data.portfolio.replace('https://', '')}</span>}
          </div>
        </div>
      </div>

      <div className="cv-body">
        <div className="cv-left">
          <section>
            <h4>About</h4>
            <div className="content-block">
              {data.about || 'Tell us about yourself, your professional background, strengths, and career goals...'}
            </div>
          </section>

          <section>
            <h4>Experience</h4>
            {data.experience && data.experience.length > 0 ? (
              data.experience.map((item, index) => (
                <div key={index} className="content-block">
                  <div className="item-header">
                    <strong>{item.company || 'Company Name'}</strong>
                    <span>{item.start || 'Start'} - {item.end || 'End'}</span>
                  </div>
                  <p className="text-slate-700 font-semibold mb-2">{item.position || 'Position Title'}</p>
                  <p className="text-slate-700 whitespace-pre-wrap">{item.summary || 'Describe your role, responsibilities and achievements...'}</p>
                </div>
              ))
            ) : (
              <div className="content-block placeholder-text">No experience added yet.</div>
            )}
          </section>

          <section>
            <h4>Education</h4>
            {data.education && data.education.length > 0 ? (
              data.education.map((item, index) => (
                <div key={index} className="content-block">
                  <div className="item-header">
                    <strong>{item.institution || 'University Name'}</strong>
                    <span>{item.start || 'Start'} - {item.end || 'End'}</span>
                  </div>
                  <p className="text-slate-700 font-semibold mb-2">{item.degree || 'Degree / Major'}</p>
                  <p className="text-slate-700 whitespace-pre-wrap">{item.summary || 'Add course details, honours, and achievements...'}</p>
                </div>
              ))
            ) : (
              <div className="content-block placeholder-text">No education added yet.</div>
            )}
          </section>
        </div>

        <div className="cv-right">
          <section>
            <h4>Skills</h4>
            <div className="skills-list">
              {skillsArray.length > 0 ? (
                skillsArray.map((skill, index) => (
                  <span key={index} className="skill-badge">{skill}</span>
                ))
              ) : (
                <span className="placeholder-text">No skills added yet...</span>
              )}
            </div>
          </section>

          <section>
            <h4>Certifications</h4>
            <div className="list-block">
              {data.certifications && data.certifications.length > 0 ? (
                data.certifications.map((cert, index) => (
                  <li key={index}>
                    <span className="font-semibold">{cert.title || 'Certification Title'}</span> • {cert.issuer || 'Issuer'} <span className="text-slate-400">({cert.year || 'Year'})</span>
                  </li>
                ))
              ) : (
                <span className="placeholder-text">No certifications added yet.</span>
              )}
            </div>
          </section>

          <section>
            <h4>Languages</h4>
            <div className="list-block">
              <li>Azerbaijani <span className="text-slate-400">(Native)</span></li>
              <li>English <span className="text-slate-400">(Professional)</span></li>
              <li>Russian <span className="text-slate-400">(Intermediate)</span></li>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default React.memo(CVPreview);
