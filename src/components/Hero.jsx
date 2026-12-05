export default function Hero() {
  return (
    <>
      <nav>
        <b>webora studios</b>
        <a className="hide" href="#portfolio">Work</a>
        <a className="hide" href="#services">Services</a>
        <a className="hide" href="#process">Process</a>
        <a className="btn line mag" href="#start">Start a project</a>
      </nav>
      <header className="hero">
        <div className="orb" aria-hidden="true" />
        <h1>
          <span className="ln"><span>Websites</span></span>
          <span className="ln"><span>people <em>remember.</em></span></span>
        </h1>
        <div className="sub">
          <p>Webora Studios designs and builds websites of every kind, from a one-page launch to a full online store.</p>
          <div className="row">
            <a className="btn mag" href="#start">Start your project</a>
            <a className="btn line mag" href="#work">Watch one get built</a>
          </div>
        </div>
      </header>
    </>
  )
}
