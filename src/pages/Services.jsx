import React from 'react'
import ServiceHome from '../components/Service/ServiceHome'
import ServiceImage from '../components/Service/ServiceImage'
import Party from '../components/Service/Party'
import Catering from '../components/Service/Catering'
import Queries from '../components/Service/Queries'
function Services() {
  return (
    <div>
      <section>
        <ServiceHome  />
      </section>
      <section>
        <ServiceImage/>
      </section>
      <section>
        <Party/>
      </section>
      <section>
        <Catering/>
      </section>
      <section>
        <Queries/>
      </section>
    </div>
  )
}

export default Services
