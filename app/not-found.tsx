import { World } from "@/components/World";
import { Nav } from "@/components/Nav";
import { base } from "@/data/site";
export default function NotFound() { return <><World /><Nav /><main id="main" className="case"><h1>No source found</h1><p className="lead">There is no page at this address. <a href={`${base}/`}>Go to the portfolio</a></p></main></>; }
