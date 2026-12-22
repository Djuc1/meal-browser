function Spinner({ label = '' }) {
  return (
    <div className="spinner" role="status" aria-label={label || 'Loading'}>
      <div className="spinner-ring" aria-hidden="true"></div>
      {label && <p className="spinner-label">{label}</p>}
    </div>
  );
}

export default Spinner;
