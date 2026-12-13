const ErrorMsg = ({
  error,
  errorBoxColor = "error-box",
  errorIcon = "error-icon",
}) => {
  return (
    <div className={`error-notif-box ${errorBoxColor}`} role="alert">
      <span className={`error-notif-icon ${errorIcon}`}>!</span>
      <span>{error}</span>
    </div>
  );
};

export default ErrorMsg;
