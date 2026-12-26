/** The mark: a small ball with three beads. It turns as the page scrolls. */
export const Ball = ({ className = "" }: { className?: string }) => <span className={`ball ${className}`} aria-hidden="true"><span><i /><i /><b /><b /><b /></span></span>;
