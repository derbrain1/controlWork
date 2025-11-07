import {createElement} from '../framework/render.js';
function createFormAddHabitComponentTemplate() {
 return (
    `

        <div class="habit-form">
            <h2>Добавить Привычку</h2>
            <form id="habit-form">
                <label for="habit-name">Название привычки:</label>
                <input type="text" id="habit-name" placeholder="Например, Утренняя зарядка" required />
                <label for="habit-status">Статус привычки:</label>
                <select id="habit-status" required>
                    <option value="active">Выполнена</option>
                    <option value="completed">Не выполнена</option>
                </select>

                <button type="submit">Добавить Привычку</button>
            </form>
        </div>`
 );
}

export default class FormAddHabitComponent {
    getTemplate() {
    return createFormAddHabitComponentTemplate();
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