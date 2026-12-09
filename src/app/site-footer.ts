
import { Component } from "@angular/core";
import {
  ASSETS,
  AVAILABILITY,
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

            <!-- Social media -->
            <div class="social-links">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i class="bi bi-facebook"></i>
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i class="bi bi-instagram"></i>
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i class="bi bi-linkedin"></i>
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <i class="bi bi-twitter-x"></i>
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i class="bi bi-youtube"></i>
              </a>
            </div>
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

            <a href="mailto:YOUR_EMAIL_ADDRESS">
              <i class="bi bi-envelope"></i>
              Contact our team
            </a>
          </div>

        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">

          <p>
            © {{ year }} AFRONEOHEALTH.
            {{ availability }}
          </p>

          <nav class="footer-bottom-links" aria-label="Legal links">
            <a href="#safety">Privacy Policy</a>
            <span class="footer-divider"></span>
            <a href="#terms">Terms of Service</a>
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
  readonly availability = AVAILABILITY;
  readonly year = new Date().getFullYear();
}
