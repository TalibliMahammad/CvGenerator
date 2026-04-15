import React from 'react';

const CVTable = ({ list, onDelete }) => {
  return (
    <table className="cv-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Job Title</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {list.length > 0 ? (
          list.map((cv) => (
            <tr key={cv.id}>
              <td>{cv.fullName || 'N/A'}</td>
              <td>{cv.email || 'N/A'}</td>
              <td>{cv.jobTitle || 'N/A'}</td>
              <td>
                <div className="actions-row">
                  <button
                    onClick={() => alert(`Viewing CV for: ${cv.fullName}`)}
                    className="secondary-btn"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onDelete(cv.id)}
                    className="danger-btn"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              No CVs created yet. Fill out the form above to create your first CV!
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default React.memo(CVTable);