import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import BuildDemo from './components/BuildDemo.jsx'
import { Services, Process, Faq } from './components/Sections.jsx'
import Work from './components/Work.jsx'
import ContactForm from './components/ContactForm.jsx'
import useEffects from './hooks/useEffects.js'

export default function App() {
  useEffects()
  return (
    <>
      <div id="prog" />
      <div id="glow" aria-hidden="true" />
      <div className="w"><Hero /></div>
      <Marquee />
      <BuildDemo />
      <Work />
      <div className="w">
        <Services />
        <Process />
        <ContactForm />
        <Faq />
        <footer><b>webora</b><p>Website design and development.</p></footer>
      </div>
    </>
  )
}
