import { base } from "@/data/site";
export default function NotFound() { return <main id="main" className="moved"><h1>Nothing here</h1><p>There is no page at this address. <a href={`${base}/`}>Go to the portfolio</a></p></main>; }
