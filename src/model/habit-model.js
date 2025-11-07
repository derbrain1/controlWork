import { my_habits } from '../mock.js'

export default class HabitModel {
    #boardhabits = my_habits;

    getHabits(){
        return this.#boardhabits;
    }
}