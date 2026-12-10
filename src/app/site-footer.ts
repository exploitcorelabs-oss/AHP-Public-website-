
import { Component } from "@angular/core";
import {
  ASSETS,
  STAFF_LOGIN,
} from "./content/site-content";

@Component({
  selector: "site-footer",
  standalone: true,
  template: `
    <footer id="staff" class="site-footer">

      <div class="container">
        <div class="footer-top">

          <!-- Brand -->
          <div class="footer-brand">
            <img
              [src]="assets + 'brand/horizontal_full_colour.svg'"
              alt="A-HEALTH"
              width="170"
              height="48"
            />

            <p>
              Connecting patients and healthcare providers through
              accessible, secure and reliable digital healthcare.
            </p>


          </div>

          <!-- Platform -->
          <nav aria-label="Platform links">
            <h2>Platform</h2>
            <a href="#platform">Overview</a>
            <a href="#p">For patients</a>
            <a href="#pr">For providers</a>
            <a href="#safety">Privacy &amp; safety</a>
          </nav>

          <!-- Company -->
          <nav aria-label="Company links">
            <h2>Company</h2>
            <a href="#about">About us</a>
            <a href="#faq">FAQs</a>
            <a [href]="staffLogin">Staff sign in</a>
          </nav>

          <!-- Contact -->
          <div class="footer-contact">
            <h2>Get in touch</h2>

            <p>
              Have questions or need assistance?
              Our team is here to help.
            </p>

            <span>Contact details will be shared here.</span>
          </div>



        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">

          <p>
            © {{ year }} AFRONEOHEALTH.
          </p>

          <nav
            class="footer-bottom-links"
            aria-label="Legal links"
          >
            <a href="#safety">Privacy Policy</a>


          </nav>

        </div>
      </div>

    </footer>
  `,
  styleUrl: "./site-footer.css",
})
export class SiteFooter {
  readonly assets = ASSETS;
  readonly staffLogin = STAFF_LOGIN;
  readonly year = new Date().getFullYear();
}
