import { Component, OnInit } from '@angular/core';
import { trigger, style, transition, animate, keyframes, query, stagger } from '@angular/animations';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss'],
  animations: [

    trigger('todos', [
      transition('* => *', [

        query(':enter', style({ opacity: 0 }), {optional: true}),

        query(':enter', stagger('300ms', [
          animate('.6s ease-in', keyframes([
            style({opacity: 0, transform: 'translateY(-75%)', offset: 0}),
            style({opacity: .5, transform: 'translateY(35px)',  offset: 0.3}),
            style({opacity: 1, transform: 'translateY(0)',     offset: 1.0}),
          ]))]), {optional: true}),

        query(':leave', stagger('300ms', [
          animate('.6s ease-in', keyframes([
            style({opacity: 1, transform: 'translateY(0)', offset: 0}),
            style({opacity: .5, transform: 'translateY(35px)',  offset: 0.3}),
            style({opacity: 0, transform: 'translateY(-75%)',     offset: 1.0}),
          ]))]), {optional: true})

      ])
    ])

  ]
})
export class TodoComponent implements OnInit {

  todoText: string = '';
  btnText: string = 'Add Todo';
  todoItems: Todo[] = [];

  constructor() { }

  ngOnInit() {
  }

  addTodo() {
    if (this.todoText.trim().length === 0) {
      return;
    }
    this.todoItems.push({ text: this.todoText, completed: false });
    this.todoText = '';
  }

  toggleComplete(i: number) {
    this.todoItems[i].completed = !this.todoItems[i].completed;
  }

  removeTodo(i: number) {
    this.todoItems.splice(i, 1);
  }

  get pendingCount(): number {
    return this.todoItems.filter(t => !t.completed).length;
  }

  get completedCount(): number {
    return this.todoItems.filter(t => t.completed).length;
  }
}
