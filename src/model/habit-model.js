import { my_habits } from '../mock.js'
import {generateID} from '../utils.js'

export default class HabitModel {
    #boardhabits = my_habits;
    #observers = [];

    getHabits(){
        return this.#boardhabits;
    }

    addHabit(name, status) {
        const newBook = {
        name,
        status: status,
        id: generateID(),
        };
        this.#boardhabits.push(newBook);
        this._notifyObservers();
        return newBook;
    }
     removeHabit(id) {
       
    const idx = this.#boardhabits.findIndex(b => b.id === id);
    if (idx !== -1) {
        
      this.#boardhabits.splice(idx, 1);
      this._notifyObservers();
      return true;
    }
    return false;
  }

    addObserver(observer) {
    this.#observers.push(observer);
  }

    removeObserver(observer) {
        this.#observers = this.#observers.filter((obs) => obs !== observer);
    }

    _notifyObservers() {
        this.#observers.forEach((observer) => observer());
    }

}