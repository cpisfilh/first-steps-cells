import { PageController } from '@open-cells/page-controller';
import { LitElement, css, html } from "lit";
import { customElement, state } from 'lit/decorators.js';
import { ElementController } from '@open-cells/element-controller';
import '@material/web/button/outlined-button.js';
import { User } from '../../components/app-index';

// @ts-ignore
@customElement('about-page')
export class AboutPage extends LitElement {
  pageController = new PageController(this);

  private elementController: ElementController;

  @state()
  protected _randomData = null;

  @state()
  protected user: User | null = null;

  constructor() {
    super()

    this.elementController = new ElementController(this);

    this.elementController.subscribe(
      'ch-auth-state',
      (user: User | null) => {
        this.user = user
      }
    )

  }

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
      <p>About page ${this.user}</p>
      <h2>About page with a button</h2>
      <md-outlined-button @click="${() => this.pageController.navigate('home')}">Go to home page</md-outlined-button>
      <p>My _randomData: ${this._randomData}</p>
      `
  }
}
