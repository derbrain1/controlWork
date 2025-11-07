import { createElement } from '../framework/render.js';

function createDeleteButtonComponentTemplate(id) {
  return `
    <button type="button" class="book-card__delete" data-id="${id}"
      aria-label="Удалить книгу">Удалить</button>
  `;
}

export default class DeleteButtonComponent {
  #id;
  element = null;

  constructor(id) {
    this.#id = id;
  }

  getTemplate() {
    return createDeleteButtonComponentTemplate(this.#id);
  }

  getElement() {
    return this.element ?? (this.element = createElement(this.getTemplate()));
  }

  removeElement() {
    this.element = null;
  }
}
