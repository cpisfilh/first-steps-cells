import { LitElement, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { ElementController } from '@open-cells/element-controller';
import '../../components/counter/counter-button.js';

export type CounterOperationType = "+" | "-" | "r";

@customElement('counter-main')
export class CounterMain extends LitElement {
  private elementController: ElementController;

  @state()
  protected counter: number = 0;

  constructor() {
    super();
    this.elementController = new ElementController(this);

    this.elementController.subscribe(
      'ch-counter-operation',
      (option:CounterOperationType) => this.operate(option)
    )
  }

  operate(option: CounterOperationType) {

    switch (option) {
      case "+":
        this.counter++;
        break;
      case "-":
        this.counter--;
        break;
      case "r":
        this.counter = 0;
        break;
      default:
        console.log("Opción inválida")
    }
  }

  render() {
    return html`
      <p>${this.counter}</p>
      <counter-button
        name="hola"
      ></counter-button>
    `;
  }
}
