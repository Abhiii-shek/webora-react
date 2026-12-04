function Mock({ type }) {
  return (
    <div className={`layer ${type}`}>
      <div className="top"><span>Coastline Stays</span><span>Rooms &nbsp; Book</span></div>
      <div className="copy"><h3>Wake up beside the sea</h3><span className="cta">Check dates</span></div>
      <div className="shot" />
      <div className="cards"><i /><i /><i /></div>
    </div>
  )
}

export default function BuildDemo() {
  return (
    <div className="build" id="work">
      <div className="pin w">
        <div className="head"><h2>From sketch to <em>live.</em></h2><p>Scroll to build this concept site.</p></div>
        <div className="frame" id="frame" role="img" aria-label="A wireframe turning into a finished travel website">
          <Mock type="wire" />
          <Mock type="final" />
          <div className="scan" />
        </div>
      </div>
    </div>
  )
}
