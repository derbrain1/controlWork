import {createElement} from '../framework/render.js';
import DeleteButtonComponent from './delete-button-component.js';

function createBookListComponentTemplate(habits = []) {
  const items = habits.map(({ id, name, status }) => `
    <li class="habit-item" data-id="${id}">
      <div class="habit-card">
        <h3 class="book-card__title" title="${name}">${name}</h3>
        <p class="book-card__status" title="${status}">${status}</p>
      </div>
    </li>
  `).join('');

  return `
    <div class="habit-list">
      <h2>Список Привычек</h2>
      <ul id="habit-list">
        ${items}
        <!-- Список привычек будет динамически отображаться здесь -->
      </ul>
    </div>
  `;
}

export default class HabitListComponent {
  #habits = [];
  element = null;

  constructor(habits = []) {
    this.#habits = habits;
  }

  getTemplate() {
    return createBookListComponentTemplate(this.#habits);
  }

  getElement({ onDelete } = {}) {
    if (!this.element) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = this.getTemplate();
      this.element = wrapper.firstElementChild;

      this.element.querySelectorAll('.habit-item').forEach((li) => {
        const id = li.dataset.id;
        const card = li.querySelector('.habit-card');
        const btn = new DeleteButtonComponent(id).getElement();
        btn.addEventListener('click', () => onDelete?.(id));
        card.appendChild(btn);
      });
    }
    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
