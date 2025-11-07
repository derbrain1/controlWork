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
        
    }

init() {

    this.#boardHabits=[...this.#habitModel.getHabits()];
    
    const habitListComponent = new HabitListComponent(this.#boardHabits);
    render(habitListComponent, this.#boardContainer);

    
}
}
