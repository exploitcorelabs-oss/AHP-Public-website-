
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

              <!-- Facebook -->
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4V10H7v3h2.9v8z"/>
                </svg>
              </a>

              <!-- Instagram -->
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect
                    x="3" y="3" width="18" height="18" rx="5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  />
                  <circle
                    cx="12" cy="12" r="4"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1"/>
                </svg>
              </a>

              <!-- LinkedIn -->
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 8H2v14h3V8zM3.5 6.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM22 14c0-3.3-1.8-6.1-5.3-6.1-1.7 0-2.9.9-3.4 1.8V8h-3v14h3v-7.1c0-1.9.4-3.7 2.7-3.7s2.3 2.1 2.3 3.8V22h3.1z"/>
                </svg>
              </a>

              <!-- YouTube -->
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5z"/>
                  <path d="m10 15.5 6-3.5-6-3.5z" fill="#ffffff"/>
                </svg>
              </a>

              <!-- X -->
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.5 6.7zM17.8 20h1.7L7.1 3.9H5.3z"/>
                </svg>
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
              Contact our team
            </a>
          </div>

          <!-- Download our app -->
          <div class="footer-app">
            <h2>Download our app</h2>

            <p>
              Access A-HEALTH services anytime, anywhere.
              Download our mobile app.
            </p>

            <div class="app-download-links">

              <!-- Google Play -->
              <a
                href="https://play.google.com/store/apps/details?id=YOUR_APP_ID"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
                class="app-store-link"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#34A853"
                    d="M3.2 2.4 14 12 3.2 21.6c-.3-.3-.5-.7-.5-1.2V3.6c0-.5.2-.9.5-1.2z"
                  />
                  <path
                    fill="#4285F4"
                    d="m3.2 2.4 12.1 6.8-3.5 2.8z"
                  />
                  <path
                    fill="#FBBC04"
                    d="m15.3 9.2 5.2 2.9c.8.4.8 1.4 0 1.8l-5.2 2.9-3.5-4.8z"
                  />
                  <path
                    fill="#EA4335"
                    d="m3.2 21.6 12.1-6.8-3.5-2.8z"
                  />
                </svg>

                <span>
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </a>

              <!-- Apple App Store -->
              <a
                href="https://apps.apple.com/app/idYOUR_APP_ID"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                class="app-store-link"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M16.7 12.8c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.8-.4 6.9 1.1 9.1.7 1.1 1.5 2.3 2.6 2.2 1-.1 1.4-.7 2.7-.7s1.7.7 2.8.7c1.2 0 1.9-1.1 2.6-2.2.8-1.2 1.1-2.4 1.1-2.5-.1 0-2.5-1-2.5-3.9zM14.5 6.5c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.5 2.8-1.3z"
                  />
                </svg>

                <span>
                  <small>DOWNLOAD ON THE</small>
                  <strong>App Store</strong>
                </span>
              </a>

            </div>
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

          <nav
            class="footer-bottom-links"
            aria-label="Legal links"
          >
            <a href="#safety">Privacy Policy</a>

            <span
              class="footer-divider"
              aria-hidden="true"
            ></span>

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
