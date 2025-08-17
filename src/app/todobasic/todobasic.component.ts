import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todobasic',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './todobasic.component.html',
  styleUrl: './todobasic.component.css'
})
export class TodobasicComponent {

  task='';
  tasklist:{title:string;done:boolean}[]=[];

  addtask()
  {
    const title=this.task.trim()
    if(title)
    {
      this.tasklist.push({title,done:false});
      this.task='';
    }
  }

  toggledone(index:number){
    this.tasklist[index].done=!this.tasklist[index].done
  }

  deletetask(index:number){
    this.tasklist.splice(index,1);
  }

}
