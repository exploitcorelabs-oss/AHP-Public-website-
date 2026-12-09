import { Component } from "@angular/core";
import { COPY, MISSION, VISION } from "../content/site-content";
import { Reveal } from "../reveal";
@Component({
  selector: "about-section",
  standalone: true,
  imports: [Reveal],
  template: `<section
    id="about"
    class="about section"
    aria-labelledby="about-heading"
  >
    <div class="container">
      <div class="about-intro">
        <div reveal>
          <p class="eyebrow">About AFRONEOHEALTH</p>
          <h2 id="about-heading">The company behind A-HEALTH.</h2>
        </div>
        <p class="lead" reveal [revealDelay]="100">{{ copy.company }}</p>
      </div>
      <div class="mission-vision">
        <article class="mission" reveal>
          <h3 class="eyebrow">Our mission</h3>
          <p data-content="mission">{{ mission }}</p>
        </article>
        <article class="vision" reveal [revealDelay]="100">
          <h3 class="eyebrow">Our vision</h3>
          <p data-content="vision">{{ vision }}</p>
        </article>
      </div>
    </div>
  </section>`,
  styleUrl: "./about-section.css",
})
export class AboutSection {
  readonly copy = COPY;
  readonly mission = MISSION;
  readonly vision = VISION;
}
