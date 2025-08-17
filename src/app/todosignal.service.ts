import { computed,effect, inject, Injectable, Signal,signal} from '@angular/core';

export type Priority='High'|'Medium'|'Low';

export interface Task{
  title:string;
  done:boolean;
  duedate:string;
  priority:Priority;
}

@Injectable({
  providedIn: 'root'
})
export class TodosignalService {
  

  private tasks=signal<Task[]>([]);
  private filter=signal<'All'|'Active'|'Completed'>('All');

  gettasks=this.tasks.asReadonly();
  getfilter=this.filter.asReadonly();

  constructor() {
    const stored=localStorage.getItem('Todo_task');
    if(stored)
    {
      this.tasks.set(JSON.parse(stored));
    }

    effect(()=>
    {
      const current=this.tasks();
      localStorage.setItem('Todo_task',JSON.stringify(current));
    })
   }
   
   setfilter(value:'All'|'Active'|'Completed')
   {
    this.filter.set(value);
   }

   get filtertasks(){
    return computed(()=>{
      const f=this.filter();
      const all=this.tasks();
      if(f=='Active')return all.filter((t)=>!t.done);
      if(f=='Completed')return all.filter((t)=>t.done);
      return all;
    })
   }

  addtask(title:string,duedate:string,priority:Priority){
    const newtask:Task={title,done:false,duedate,priority};
    this.tasks.update((list)=>[...list,newtask]);
  }

  toggledone(index:number){
    this.tasks.update((list) => {
      const updated=[...list];
      updated[index].done=!updated[index].done;
      return updated;
    })
  }

  deletetask(index:number){
    this.tasks.update((list)=>list.filter((_,i)=>i!==index));
  }

  updatetask(index:number,newtitle:string){
    this.tasks.update((list)=>{
      const updated=[...list];
      updated[index]={...updated[index],title:newtitle}
      return updated;
    })
  }
  
   reordertasks(prev: number, curr: number) {
    this.tasks.update((list) => {
      const updated = [...list];
      const [moved] = updated.splice(prev, 1);
      updated.splice(curr, 0, moved);
      return updated;
    });
  }
  clearall(){
    this.tasks.set([]);
  }
}
