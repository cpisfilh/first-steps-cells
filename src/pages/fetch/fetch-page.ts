import { PageController } from "@open-cells/page-controller";
import { html, LitElement } from "lit";
import { customElement, state } from "lit/decorators.js";

interface UserJson {
  id: number;
  name: string;
  username: string;
}

@customElement('fetch-page')
export class FetchPage extends LitElement {

  private pageController = new PageController(this);

  @state()
  protected _data:UserJson[] = [];

  async getData() {
    const resp = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await resp.json()
    this._data = data as UserJson[]
  }

  onPageEnter() {
    this.getData()
  }

  render() {
    return html`
        <h1>Fetch Page</h1>
        ${this._data.map((item) => html`<p>${item.name}</p>`)}
        <button @click=${this.getData} >refresh</button>
      `
  }
}
