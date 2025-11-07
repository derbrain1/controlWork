import HabitModel from '../model/habit-model.js';
import {render} from '../framework/render.js';
import HabitListComponent from '../view/habit-list-component.js';


export default class HabitBoardPresenter {
    

    #boardContainer=null;
    #habitModel=null;
    #boardHabits=[]

    constructor (boardContainer, habitModel) {
        this.#boardContainer=boardContainer;
        this.#habitModel=habitModel;
         this.#habitModel.addObserver(this.#handleModelChange.bind(this));
 
        
    }

init() {

    this.#renderHabits();
    
}
    #renderHabits(){
        
    this.#boardHabits=[...this.#habitModel.getHabits()];
    const habitListComponent = new HabitListComponent(this.#boardHabits);

    const element = habitListComponent.getElement({
      onDelete: this.#handleDeleteHabit.bind(this)
    });
        render(habitListComponent, this.#boardContainer);

    }
    createHabit() {
  const habitName = document.querySelector('#habit-name').value.trim();
  const selectEl = document.querySelector('#habit-status');
  const habitStatus = selectEl.value.trim();

  const optionEl = selectEl.querySelector(`option[value="${habitStatus}"]`);
  const habitStatusText = optionEl ? optionEl.textContent.trim() : '';

  if (!habitName) {
    return; // Не добавлять, если название пустое
  }

  this.#habitModel.addHabit(habitName, habitStatusText);

  document.querySelector('#habit-name').value = '';
  document.querySelector('#habit-status').value = '';
}

     #handleDeleteHabit(id) {
    // ID приходит строкой — приводим к числу, если нужно
    const numericId = Number(id);
    const hasDash = id.includes("-");
    if (hasDash){
       
        this.#habitModel.removeHabit(id);
    }else{
        
    this.#habitModel.removeHabit(numericId);
    }
    
  }
  #clearAllHabits(){
    const bookListEl = document.querySelector('.habit-list');
    if (bookListEl) {
        bookListEl.remove();
}}
    #handleModelChange() {
    // Перерисовываем книги при изменении модели
    this.#clearAllHabits();
    this.#renderHabits();
    
  }
}
