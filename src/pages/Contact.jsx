import React from 'react'
import ContactHero from '../components/contact/ContactHero'
import ContactMap from '../components/contact/ContactMap'
function Contact() {
  return (
    <div>
      <section>
        <ContactHero/>
      </section>

      <section>
        <ContactMap/>
      </section>
    </div>
  )
}

export default Contact