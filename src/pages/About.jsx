import React from "react";
import Abouthero from '../components/About/Abouthero'
import Aboutvideo from "../components/About/Aboutvideo";
import Love from "../components/About/Love";
import Handcraft from "../components/About/Handcraft";
import Tradition from "../components/About/Tradition";
import Ceo from "../components/About/Ceo";
import Meet from "../components/About/Meet";

function About() {
  return (
    <div>
      <section>
        <Abouthero />
      </section>

      <section>
        <Aboutvideo />
      </section>

      <section>
        <Love/>
      </section>

      <section>
        <Handcraft/>
      </section>

      <section>
        <Tradition/>
      </section>

      <section>
        <Ceo/>
      </section>

      <section>
        <Meet/>
      </section> 
    </div>
  );
}

export default About;