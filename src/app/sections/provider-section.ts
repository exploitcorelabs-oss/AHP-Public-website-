import { Component } from "@angular/core";
import { COPY, PROVIDERS } from "../content/site-content";
import { Reveal } from "../reveal";
@Component({
  selector: "provider-section",
  standalone: true,
  imports: [Reveal],
  template: `<section
    id="pr"
    class="providers"
    aria-labelledby="providers-heading"
  >
    <div class="container">
      <div class="heading" reveal>
        <p class="eyebrow">For providers</p>
        <h2 id="providers-heading">
          Coordinate care across the whole journey.
        </h2>
        <p class="lead">{{ copy.providerLead }}</p>
      </div>
      <div class="cards">
        @for (provider of providers; track provider.title; let i = $index) {
          <article reveal [revealDelay]="i * 70">
            <h3>{{ provider.title }}</h3>
            <p>{{ provider.text }}</p>
          </article>
        }
      </div>
    </div>
  </section>`,
  styleUrl: "./provider-section.css",
})
export class ProviderSection {
  readonly copy = COPY;
  readonly providers = PROVIDERS;
}
