const LoadingButton = ({ loading, children, className = "btn-primary", ...props }) => {
  return (
    <button className={className} disabled={loading || props.disabled} {...props}>
      {loading ? "Working..." : children}
    </button>
  );
};

export default LoadingButton;
