/** A folder with a labelled tab and a sheet of paper inside. */
function Folder({ tab, className = "", children }) {
  return (
    <div className={`folder ${className}`}>
      <span className="tab">{tab}</span>
      <div className="paper">{children}</div>
    </div>
  );
}

export default Folder;
