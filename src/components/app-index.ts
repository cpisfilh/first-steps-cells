import { startApp } from '@open-cells/core';
import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { ElementController } from '@open-cells/element-controller';
import { routes } from '../router/routes.js';
import { styles } from './app-index.css.js';

startApp({
  routes,
  mainNode: 'app-content',
});

export interface User {
  id: number;
  name: string;
  email: string;
}

@customElement('app-index')
export class AppIndex extends LitElement {
  elementController = new ElementController(this);

  @state()
    protected user : User | null = null

  static styles = styles;

  login() {
    this.user = {
      id: 1,
      name: 'Cristhian',
      email: 'cristhian@example.com'
    };

    this.elementController.publish(
      'ch-auth-state',
      this.user
    );
  }

  logout() {
    this.user = null;

    this.elementController.publish(
      'ch-auth-state',
      this.user
    );
  }

  render() {
    return html`
      <header>
        <nav>
          <a class="brand-link" href="/">
            <img class="brand-logo" src="https://www.opencells.dev/images/logo.svg" alt="Open Cells" />
          </a>
          <ul class="nav-links">
            <li><a href="https://www.opencells.dev/docs/index.html" target="_blank" rel="noopener">Documentación</a></li>
            <li><a href="https://github.com/BBVA/open-cells" target="_blank" rel="noopener">GitHub</a></li>
            ${this.user?.name}
          </ul>
        </nav>
      </header>
      <main role="main" tabindex="-1">
        <slot></slot>
      </main>
      <button @click=${this.login}>login</button>
      <button @click=${this.logout}>logout</button>
    `;
  }
}
