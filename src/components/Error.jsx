const Error = ({ error }) => {
  return (
    <div className="error-box" role="alert">
      <span className="error-icon">!</span>
      <span>{error}</span>
    </div>
  );
};

export default Error;
