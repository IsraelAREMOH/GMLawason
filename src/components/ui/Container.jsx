const Container = ({ children, className = "" }) => (
  <div className={`max-w-content mx-auto px-6 md:px-10 lg:px-16 ${className}`}>
    {children}
  </div>
);

export default Container;
