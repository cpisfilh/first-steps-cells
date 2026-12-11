import { PageController } from '@open-cells/page-controller';
import { LitElement, css, html } from "lit";
import { customElement, state } from 'lit/decorators.js';
import '@material/web/button/outlined-button.js';

// @ts-ignore
@customElement('about-page')
export class AboutPage extends LitElement {
  pageController = new PageController(this);

  @state()
  protected _randomData = null;

  onPageEnter() {
    this.pageController.subscribe('ch-custom-data', (data:any) => {
      this._randomData = data;
    })
  }

  onPageLeave() {
    this.pageController.unsubscribe('ch-custom-data');
  }

  static styles = css`

    `;

  render() {
    return html`
      <p>About page</p>
      <h2>About page with a button</h2>
      <md-outlined-button @click="${() => this.pageController.navigate('home')}">Go to home page</md-outlined-button>
      <p>My _randomData: ${this._randomData}</p>
      `
  }
}
