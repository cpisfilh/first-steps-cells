import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { CounterOperationType } from './counter-main';
import { ElementController } from '@open-cells/element-controller';

@customElement('counter-button')
export class CounterButton extends LitElement {
  private elementController: ElementController;

  @property()
  name!: string;

  constructor() {
    super();
    this.elementController = new ElementController(this);
  }

  operate(option: CounterOperationType) {
      this.elementController.publish(
        'ch-counter-operation',
        option
      );
    }

  render() {
    return html`
      <p>${this.name}</p>
      <button @click=${() => this.operate('-')}>-</button>
      <button @click=${() => this.operate('r')}>reset</button>
      <button @click=${() => this.operate('+')}>+</button>
    `;
  }
}
