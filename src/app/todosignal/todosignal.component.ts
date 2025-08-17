import { Component } from '@angular/core';
import { Priority, Task, TodosignalService } from '../todosignal.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-todosignal',
  standalone:true,
  imports: [FormsModule,CommonModule,DragDropModule],
  templateUrl: './todosignal.component.html',
  styleUrl: './todosignal.component.css'
})
export class TodosignalComponent {

  title='';
  duedate='';
  priority: Priority='Medium';
  editingindex:number|null=null;
  editingtitle='';

  constructor(public todosignalservice:TodosignalService){}

  addtask(){
    const tasktitle=this.title.trim();
    if(tasktitle&&this.duedate){
      this.todosignalservice.addtask(tasktitle,this.duedate,this.priority);
      this.title='';
      this.duedate='';
      this.priority='Medium'
    }
  }

  startedit(index:number,currenttitle:string){
      this.editingindex=index;
      this.editingtitle=currenttitle;
  }

  saveedit(index:number){
    const trimed=this.editingtitle.trim();
    if(trimed){
      this.todosignalservice.updatetask(index,trimed);
    }
    this.editingindex=null;
    this.editingtitle='';
  }

  canceledit(){
    this.editingindex=null;
    this.editingtitle='';
  }

  drop(event:CdkDragDrop<Task[]>){
     this.todosignalservice.reordertasks(event.previousIndex,event.currentIndex);
  }

}
