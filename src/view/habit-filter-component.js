import {createElement} from '../framework/render.js';
function createHabitFilterComponentTemplate() {
 return (
    `<div class="habit-filter">
            <h2>Фильтры</h2>
            <label for="status-filter">Фильтр по статусу:</label>
            <select id="status-filter">
                <option value="all">Все</option>
                <option value="active">Не выполнен</option>
                <option value="completed">Выполнен</option>
            </select>
        </div>`
 );
}

export default class HabitFilterComponent {
    getTemplate() {
    return createHabitFilterComponentTemplate();
    }
    getElement() {
    if (!this.element) {this.element = createElement(this.getTemplate());
    }
    return this.element;
    }
    removeElement() {
    this.element = null;
    }
}