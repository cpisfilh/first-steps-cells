import { html, LitElement } from 'lit';
import { PageController } from '@open-cells/page-controller';
import { customElement } from 'lit/decorators.js';
import '../../components/counter/counter-main.js';

// @ts-ignore
@customElement('home-page')
export class HomePage extends LitElement {
  pageController = new PageController(this);

  protected createRenderRoot(): HTMLElement | DocumentFragment {
    // @ts-ignore
    return this;
  }

  onPageEnter() {
    this.pageController.publish('ch-custom-data', "Hello! I'm a channel lue!");
    console.log("Hola")
  }

  onPageLeave() {
    console.log("Saliendo")
  }

  render() {
    return html`
      <div class="features">
        <div class="feature">
          <div class="feature-icon">🧩</div>
          <div class="feature-text">
            <strong>Web Components</strong>
            <span>Built with LitElement &amp; standards</span>
          </div>
        </div>
        <div class="feature">
          <div class="feature-icon">🎨</div>
          <div class="feature-text">
            <strong>Customisable</strong>
            <span>CSS custom properties throughout</span>
          </div>
        </div>
        <div class="feature">
          <div class="feature-icon">⚡</div>
          <div class="feature-text">
            <strong>Fast Routing</strong>
            <span>Client-side navigation with lazy loading</span>
          </div>
        </div>
        <counter-main></counter-main>
        <button
          class="btn"
          @click="${() => this.pageController.navigate('about')}"
        >
          Sobre nosotros
        </button>
      </div>
    `;
  }
}
