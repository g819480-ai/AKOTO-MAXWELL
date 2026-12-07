const phone = "+233552538287";
const displayPhone = "+233 55 253 8287";
const whatsapp = "https://wa.me/233552538287";

export default function Home() {
  return <main>
    <div className="topline"><span className="dot"/> PERSONAL PROFILE <i/> GHANA · 2026</div>
    <header className="nav wrap">
      <a className="logo" href="#home"><b>AM</b> AKOTO<span>.</span></a>
      <nav><a href="#about">ABOUT</a><a href="#journey">JOURNEY</a><a href="#contact">CONTACT</a></nav>
      <a className="navbutton" href={whatsapp} target="_blank" rel="noreferrer">LET’S TALK ↗</a>
    </header>
    <section className="hero wrap" id="home">
      <div className="hero-copy">
        <div className="kicker"><span/> A PERSONAL INTRODUCTION</div>
        <h1>AKOTO<br/><em>MAXWELL</em><strong>.</strong></h1>
        <p className="intro">A name. A story. A future still unfolding.</p>
        <p className="subintro">Every journey has a beginning. This is a space to get to know Akoto Maxwell and connect as the next chapter takes shape.</p>
        <div className="actions"><a className="goldbutton" href="#about">DISCOVER MORE <b>↓</b></a><a className="simplelink" href="#contact">GET IN TOUCH ↗</a></div>
        <div className="hero-foot"><span>01 / PERSONAL PROFILE</span><span>INDEPENDENT · AUTHENTIC · OPEN</span></div>
      </div>
      <div className="visual"><div className="gridlines"/><div className="ring r1"/><div className="ring r2"/><div className="ring r3"/><div className="monogram"><span>AM</span></div><div className="visual-top">THE NEXT CHAPTER <b>✳</b></div><div className="visual-bottom"><span>FIG. 001</span><span>AKOTO MAXWELL</span></div></div>
      <a className="scroll" href="#about">↓ &nbsp; SCROLL TO EXPLORE</a>
    </section>
    <div className="ticker"><div>IDENTITY <b>✳</b> JOURNEY <b>✳</b> POSSIBILITY <b>✳</b> CONNECTION <b>✳</b> IDENTITY <b>✳</b> JOURNEY <b>✳</b></div></div>
    <section className="section wrap" id="about">
      <div className="label">01 <span>—</span> ABOUT</div>
      <div className="split"><h2>MORE THAN<br/>A <em>NAME.</em></h2><div className="copy"><small>MEET AKOTO MAXWELL</small><p className="large">A personal story is never finished. It grows with every experience, every connection and every new opportunity.</p><p>This website is a place to introduce Akoto Maxwell, share a little of his journey and make it easier for people to connect with him.</p></div></div>
    </section>
    <section className="journey" id="journey"><div className="wrap">
      <div className="label">02 <span>—</span> EDUCATION & JOURNEY</div>
      <div className="journey-content"><div><small>EDUCATION</small><h2>THE<br/><em>FOUNDATION.</em></h2></div><div className="school-card"><span className="school-icon">✳</span><div><small>SCHOOL ATTENDED</small><h3>Bodwesango</h3><p>A part of Akoto Maxwell’s story.</p></div><span className="school-year">GHANA</span></div></div>
    </div></section>
    <section className="quote-section"><div className="wrap"><div className="label">03 <span>—</span> A THOUGHT</div><div className="quote-mark">“</div><h2>THE FUTURE IS<br/>AN <em>OPEN PAGE.</em></h2><p>Make room for the possibilities ahead.</p></div></section>
    <section className="section wrap contact" id="contact"><div className="label">04 <span>—</span> CONTACT</div><div className="contact-grid"><div><small>START A CONVERSATION</small><h2>LET’S<br/>CONNECT<span>.</span></h2><p>Have something to say? Reach out directly.</p></div><div className="contact-card"><small>CONTACT AKOTO MAXWELL</small><div className="person">Akoto Maxwell</div><a className="phone" href={`tel:${phone}`}>{displayPhone} ↗</a><a className="goldbutton wide" href={whatsapp} target="_blank" rel="noreferrer">MESSAGE ON WHATSAPP <b>↗</b></a><a className="call" href={`tel:${phone}`}>OR CALL DIRECTLY</a></div></div></section>
    <footer><div className="wrap footer-top"><a className="logo" href="#home"><b>AM</b> AKOTO<span>.</span></a><span>THE NEXT CHAPTER STARTS NOW.</span><a href="#home">BACK TO TOP ↑</a></div><div className="wrap footer-bottom"><span>© 2026 AKOTO MAXWELL</span><span>PERSONAL WEBSITE CONCEPT</span></div></footer>
  </main>;
}
