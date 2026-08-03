import Link from "next/link";
export default function NotFound(){return <div className="not-found container"><div className="terminal-404"><span>codeinpink404</span><h1>Welp... looks like this page got lost in the stack.</h1><pre>{`Error 404\nroute.resolve() => undefined\nrecovery: return home;`}</pre><Link className="button primary" href="/">Return to portfolio</Link></div></div>}
