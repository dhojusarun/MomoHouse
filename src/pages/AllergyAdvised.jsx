import React from 'react'
import Allergyhero from '../components/AllergyAdvice/Allergyhero'
import Ingredients from '../components/AllergyAdvice/Ingredients'
import Advice from '../components/AllergyAdvice/Advice'

function AllergyAdvice() {
  return (
    <div>
     <section>
       <Allergyhero/>
     </section>

     <section>
       <Ingredients/>
     </section>

     <section>
      <Advice/>
     </section>
    </div>
  )
}

export default AllergyAdvice