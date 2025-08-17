import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodobasicComponent } from './todobasic/todobasic.component';
import { TodosignalComponent } from './todosignal/todosignal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TodobasicComponent,TodosignalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'todolist';
}
