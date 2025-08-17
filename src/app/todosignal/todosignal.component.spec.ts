import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosignalComponent } from './todosignal.component';

describe('TodosignalComponent', () => {
  let component: TodosignalComponent;
  let fixture: ComponentFixture<TodosignalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodosignalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodosignalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
