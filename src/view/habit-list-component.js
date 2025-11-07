import {createElement} from '../framework/render.js';

function createBookListComponentTemplate(habits = []) {
  const items = habits.map(({ name, status }) => `
    <li class="habit-item">
      <div class="book-card">
        <h3 class="book-card__title" title="${name}">${name}</h3>
        <p class="book-card__status" title="${status}">${status}</p>
        
      </div>
    </li>
  `).join(''); 
  
  return `
    <div class="habit-list">
            <h2>Список Привычек</h2>
            <div id="habit-list">
              ${items}
                <!-- Список привычек будет динамически отображаться здесь -->
            </div>
        </div>
  `;
}




export default class HabitListComponent {
    #habits = [];
    constructor(habits = []) {
        this.#habits = habits;
        this.element = null;
    }

    getTemplate() {
        return createBookListComponentTemplate(this.#habits);
    }

    getElement() {
        if (!this.element) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = this.getTemplate();
        this.element = wrapper.firstElementChild;
        }
        return this.element;
    } 
    removeElement() {
    this.element = null;
    }
}