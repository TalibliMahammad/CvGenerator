import React, { useState } from 'react';
import { useFormik, FormikProvider } from 'formik';
import { cvSchema } from './schemas/cvSchema';
import CVForm from './components/CVFrom';
import CVPreview from './components/CVPreview';
import CVTable from './components/CVTable';

function App() {
  const [cvList, setCvList] = useState([]);

  const formik = useFormik({
    initialValues: {
      fullName: '', jobTitle: '', email: '', phone: '',
      linkedin: '', portfolio: '', about: '',
      skills: [], photo: '',
      experience: [
        { company: '', position: '', start: '', end: '', summary: '' },
      ],
      education: [
        { institution: '', degree: '', start: '', end: '', summary: '' },
      ],
      certifications: [
        { title: '', issuer: '', year: '' },
      ],
    },
    validationSchema: cvSchema,
    onSubmit: (values, { resetForm }) => {
      setCvList([{ ...values, id: Date.now() }, ...cvList]);
      resetForm();
    },
  });

  return (
    <div>
      <div className="container">
        <div className="page-header">
          <h1>CV Generator</h1>
          <p>Create professional CVs in seconds with our modern design</p>
        </div>

        <div className="top-layout">
          <div className="form-card">
            <div className="section-title">
              <div className="icon">📝</div>
              <div>
                <h2>CV Information</h2>
                <p>Fill in your details to create your CV</p>
              </div>
            </div>
            <FormikProvider value={formik}>
              <CVForm formik={formik} />
            </FormikProvider>
          </div>

          <div className="preview-card">
            <div className="preview-head">
              <div className="section-title">
                <div className="icon">👁️</div>
                <div>
                  <h2>Live Preview</h2>
                  <p>See how your CV looks in real-time</p>
                </div>
              </div>
              <button
                onClick={() => window.print()}
                className="download-btn"
              >
                Print PDF
              </button>
            </div>
            <CVPreview data={formik.values} />
          </div>
        </div>

        <div className="table-section">
          <div className="table-header">
            <div className="section-title">
              <div className="icon">📚</div>
              <div>
                <h3>Saved CVs</h3>
                <p>Manage your created CVs</p>
              </div>
            </div>
          </div>
          <CVTable
            list={cvList}
            onDelete={(id) => setCvList(cvList.filter(i => i.id !== id))}
          />
        </div>
      </div>
    </div>
  );
}

export default App;