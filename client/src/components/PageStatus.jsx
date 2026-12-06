const PageStatus = ({ children, error = false, action }) => (
  <div className={`page-state ${error ? 'page-state-error' : ''}`} role={error ? 'alert' : 'status'}>
    <span className={error ? 'state-icon' : 'loader'} aria-hidden="true">{error ? '!' : ''}</span>
    <p>{children}</p>
    {action}
  </div>
)

export default PageStatus
