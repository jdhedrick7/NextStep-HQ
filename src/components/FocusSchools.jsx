import { focusSchools } from '../data/professors';

function FocusSchools() {
  return (
    <div className="panel focus-panel">
      <div className="p-head">
        <span className="p-title">FOCUS SCHOOLS</span>
      </div>
      <div className="focus-scroll">
        {focusSchools.map((school) => {
          const adopted = school.professors.filter((p) => p.active).length;
          const total = school.professors.length;

          return (
            <div key={school.id} className="school-block">
              <div className="school-head">
                <div>
                  <span className="school-name">{school.name}</span>
                  <span className="school-full">{school.city}</span>
                </div>
                <span className="school-ratio">
                  {adopted}<span className="dim">/{total}</span>
                </span>
              </div>
              <div className="prof-grid">
                {school.professors.map((p) => (
                  <div key={p.id} className={`pg-item ${p.active ? 'pg-active' : ''}`}>
                    <span className={`pg-check ${p.active ? 'pg-on' : ''}`}>
                      {p.active ? '✓' : ''}
                    </span>
                    <span className="pg-name">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FocusSchools;
