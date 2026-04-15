import React, { useState } from 'react';
import { FieldArray } from 'formik';

const CVForm = ({ formik }) => {
  const [skillInput, setSkillInput] = useState('');

  const handleAddSkill = (arrayHelpers) => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    const existingSkills = formik.values.skills || [];
    if (existingSkills.includes(trimmed)) {
      setSkillInput('');
      return;
    }
    arrayHelpers.push(trimmed);
    setSkillInput('');
  };

  return (
    <form onSubmit={formik.handleSubmit}>
    <div className="input-group">
      <label>Full Name</label>
      <input
        name="fullName"
        placeholder="Enter your full name"
        {...formik.getFieldProps('fullName')}
      />
      {formik.touched.fullName && formik.errors.fullName && (
        <div className="error">{formik.errors.fullName}</div>
      )}
    </div>

    <div className="input-group">
      <label>Job Title</label>
      <input
        name="jobTitle"
        placeholder="Enter your job title"
        {...formik.getFieldProps('jobTitle')}
      />
      {formik.touched.jobTitle && formik.errors.jobTitle && (
        <div className="error">{formik.errors.jobTitle}</div>
      )}
    </div>

    <div className="input-group">
      <label>Email</label>
      <input
        name="email"
        type="email"
        placeholder="Enter your email"
        {...formik.getFieldProps('email')}
      />
      {formik.touched.email && formik.errors.email && (
        <div className="error">{formik.errors.email}</div>
      )}
    </div>

    <div className="input-group">
      <label>Phone</label>
      <input
        name="phone"
        placeholder="Enter your phone number"
        {...formik.getFieldProps('phone')}
      />
      {formik.touched.phone && formik.errors.phone && (
        <div className="error">{formik.errors.phone}</div>
      )}
    </div>

    <div className="input-group">
      <label>LinkedIn</label>
      <input
        name="linkedin"
        placeholder="Enter your LinkedIn URL"
        {...formik.getFieldProps('linkedin')}
      />
      {formik.touched.linkedin && formik.errors.linkedin && (
        <div className="error">{formik.errors.linkedin}</div>
      )}
    </div>

    <div className="input-group">
      <label>Portfolio</label>
      <input
        name="portfolio"
        placeholder="Enter your portfolio URL"
        {...formik.getFieldProps('portfolio')}
      />
      {formik.touched.portfolio && formik.errors.portfolio && (
        <div className="error">{formik.errors.portfolio}</div>
      )}
    </div>

    <div className="input-group">
      <label>About</label>
      <textarea
        name="about"
        placeholder="Tell us about yourself"
        {...formik.getFieldProps('about')}
      />
      {formik.touched.about && formik.errors.about && (
        <div className="error">{formik.errors.about}</div>
      )}
    </div>

    <FieldArray name="experience">
      {(arrayHelpers) => (
        <div className="field-array-section">
          <div className="section-row">
            <h3>Experience</h3>
            <button
              type="button"
              className="add-item-btn"
              onClick={() => arrayHelpers.push({ company: '', position: '', start: '', end: '', summary: '' })}
            >
              + Add Experience
            </button>
          </div>

          {formik.values.experience.map((experience, index) => (
            <div key={index} className="array-item">
              <div className="field-note">Experience #{index + 1}</div>
              <div className="item-grid">
                <div className="input-group">
                  <label>Company</label>
                  <input
                    name={`experience[${index}].company`}
                    placeholder="Company name"
                    value={experience.company}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.experience?.[index]?.company && formik.errors.experience?.[index]?.company && (
                    <div className="error">{formik.errors.experience[index].company}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>Position</label>
                  <input
                    name={`experience[${index}].position`}
                    placeholder="Job title"
                    value={experience.position}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.experience?.[index]?.position && formik.errors.experience?.[index]?.position && (
                    <div className="error">{formik.errors.experience[index].position}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    name={`experience[${index}].start`}
                    placeholder="Start date"
                    value={experience.start}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.experience?.[index]?.start && formik.errors.experience?.[index]?.start && (
                    <div className="error">{formik.errors.experience[index].start}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    name={`experience[${index}].end`}
                    placeholder="End date or Present"
                    value={experience.end}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.experience?.[index]?.end && formik.errors.experience?.[index]?.end && (
                    <div className="error">{formik.errors.experience[index].end}</div>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label>Summary</label>
                <textarea
                  name={`experience[${index}].summary`}
                  placeholder="Describe your responsibilities and achievements"
                  value={experience.summary}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.experience?.[index]?.summary && formik.errors.experience?.[index]?.summary && (
                  <div className="error">{formik.errors.experience[index].summary}</div>
                )}
              </div>

              <button
                type="button"
                className="remove-item-btn"
                onClick={() => arrayHelpers.remove(index)}
              >
                Remove Experience
              </button>
            </div>
          ))}

          {typeof formik.errors.experience === 'string' && formik.touched.experience && (
            <div className="error">{formik.errors.experience}</div>
          )}
        </div>
      )}
    </FieldArray>

    <FieldArray name="education">
      {(arrayHelpers) => (
        <div className="field-array-section">
          <div className="section-row">
            <h3>Education</h3>
            <button
              type="button"
              className="add-item-btn"
              onClick={() => arrayHelpers.push({ institution: '', degree: '', start: '', end: '', summary: '' })}
            >
              + Add Education
            </button>
          </div>

          {formik.values.education.map((education, index) => (
            <div key={index} className="array-item">
              <div className="field-note">Education #{index + 1}</div>
              <div className="item-grid">
                <div className="input-group">
                  <label>University</label>
                  <input
                    name={`education[${index}].institution`}
                    placeholder="University name"
                    value={education.institution}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.education?.[index]?.institution && formik.errors.education?.[index]?.institution && (
                    <div className="error">{formik.errors.education[index].institution}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>Degree / Major</label>
                  <input
                    name={`education[${index}].degree`}
                    placeholder="Degree or major"
                    value={education.degree}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.education?.[index]?.degree && formik.errors.education?.[index]?.degree && (
                    <div className="error">{formik.errors.education[index].degree}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    name={`education[${index}].start`}
                    placeholder="Start date"
                    value={education.start}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.education?.[index]?.start && formik.errors.education?.[index]?.start && (
                    <div className="error">{formik.errors.education[index].start}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    name={`education[${index}].end`}
                    placeholder="End date or Present"
                    value={education.end}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.education?.[index]?.end && formik.errors.education?.[index]?.end && (
                    <div className="error">{formik.errors.education[index].end}</div>
                  )}
                </div>
              </div>

              <div className="input-group">
                <label>Details</label>
                <textarea
                  name={`education[${index}].summary`}
                  placeholder="Add degree details or achievements"
                  value={education.summary}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.education?.[index]?.summary && formik.errors.education?.[index]?.summary && (
                  <div className="error">{formik.errors.education[index].summary}</div>
                )}
              </div>

              <button
                type="button"
                className="remove-item-btn"
                onClick={() => arrayHelpers.remove(index)}
              >
                Remove Education
              </button>
            </div>
          ))}

          {typeof formik.errors.education === 'string' && formik.touched.education && (
            <div className="error">{formik.errors.education}</div>
          )}
        </div>
      )}
    </FieldArray>

    <FieldArray name="certifications">
      {(arrayHelpers) => (
        <div className="field-array-section">
          <div className="section-row">
            <h3>Certifications</h3>
            <button
              type="button"
              className="add-item-btn"
              onClick={() => arrayHelpers.push({ title: '', issuer: '', year: '' })}
            >
              + Add Certification
            </button>
          </div>

          {formik.values.certifications.map((certificate, index) => (
            <div key={index} className="array-item">
              <div className="field-note">Certification #{index + 1}</div>
              <div className="item-grid">
                <div className="input-group">
                  <label>Title</label>
                  <input
                    name={`certifications[${index}].title`}
                    placeholder="Certification title"
                    value={certificate.title}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.certifications?.[index]?.title && formik.errors.certifications?.[index]?.title && (
                    <div className="error">{formik.errors.certifications[index].title}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>Issuer</label>
                  <input
                    name={`certifications[${index}].issuer`}
                    placeholder="Issuing organization"
                    value={certificate.issuer}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.certifications?.[index]?.issuer && formik.errors.certifications?.[index]?.issuer && (
                    <div className="error">{formik.errors.certifications[index].issuer}</div>
                  )}
                </div>

                <div className="input-group">
                  <label>Year</label>
                  <input
                    name={`certifications[${index}].year`}
                    placeholder="Year"
                    value={certificate.year}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.certifications?.[index]?.year && formik.errors.certifications?.[index]?.year && (
                    <div className="error">{formik.errors.certifications[index].year}</div>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="remove-item-btn"
                onClick={() => arrayHelpers.remove(index)}
              >
                Remove Certification
              </button>
            </div>
          ))}

          {typeof formik.errors.certifications === 'string' && formik.touched.certifications && (
            <div className="error">{formik.errors.certifications}</div>
          )}
        </div>
      )}
    </FieldArray>

    <FieldArray name="skills">
      {(arrayHelpers) => (
        <div className="field-array-section">
          <div className="input-group">
            <label>Skills</label>
            <div className="skills-input-row">
              <input
                type="text"
                placeholder="Add a skill"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(arrayHelpers);
                  }
                }}
              />
              <button
                type="button"
                className="add-item-btn"
                onClick={() => handleAddSkill(arrayHelpers)}
              >
                + Add Skill
              </button>
            </div>
            {formik.touched.skills && formik.errors.skills && (
              <div className="error">{formik.errors.skills}</div>
            )}
          </div>

          <div className="skills-list-form">
            {formik.values.skills.length > 0 ? (
              formik.values.skills.map((skill, index) => (
                <div key={index} className="skill-chip">
                  <span>{skill}</span>
                  <button
                    type="button"
                    className="remove-item-btn small"
                    onClick={() => arrayHelpers.remove(index)}
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <div className="placeholder-text">No skills added yet.</div>
            )}
          </div>
        </div>
      )}
    </FieldArray>

    <div className="input-group">
      <label>Profile Photo</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            formik.setFieldValue('photo', URL.createObjectURL(file));
          }
        }}
      />
    </div>

    <button type="submit" className="save-btn">
      Save CV
    </button>
  </form>
  );
};

export default React.memo(CVForm);
