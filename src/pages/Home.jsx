import React from 'react'
import Map from '../components/Home/Map'
import Hero from '../components/Home/Hero'
import Customerlove from '../components/Home/Customerlove'
import Offer from '../components/Home/Offer'
import Happycustomer from '../components/Home/Happycustomer'
import Touch from '../components/Home/Touch'
import ProductList from '../components/Home/ProductList'
function Home() {
  return (
    <div>
      <section>
        <Hero/>
      </section> 

      <section>
        <ProductList/>
      </section>
      
      <section>
        <Customerlove/>
      </section>

      <section>
        <Offer/>
      </section>

      <section>
        <Happycustomer/>
      </section>

      <section>
        <Touch/>
      </section>

      <section>
          <Map/>
      </section>
     
    </div>
  )
}

export default Home