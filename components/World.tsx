/** Projects live in a deep teal room, everything else on cream. The attribute is set before the first paint. */
export const World = ({ deep = false }: { deep?: boolean }) => <div className={deep ? "room deep" : "room"} aria-hidden="true"><i /><i /><i /></div>;
