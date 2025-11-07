import FormAddHabitComponent from './view/form-add-habit-component.js';
import { render, RenderPosition } from './framework/render.js';
import HabitFilterComponent from './view/habit-filter-component.js';
import HabitListComponent from './view/habit-list-component.js';
import HabitModel from './model/habit-model.js';
import HabitBoardPresenter from './presenter/habit-board-presenter.js';

const formContainer = document.querySelector('.container');

const formAddHabitComponent = new FormAddHabitComponent({ onClick: handleNewTaskButtonClick});
function handleNewTaskButtonClick() {
  habitBoardPresenter.createHabit();
}
render(formAddHabitComponent, formContainer);

const habitFilterComponent = new HabitFilterComponent();
render(habitFilterComponent, formContainer);


const habitModel = new HabitModel();
const habitBoardPresenter = new HabitBoardPresenter(
  formContainer,
  habitModel,);

habitBoardPresenter.init();
