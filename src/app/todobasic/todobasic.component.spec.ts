import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodobasicComponent } from './todobasic.component';

describe('TodobasicComponent', () => {
  let component: TodobasicComponent;
  let fixture: ComponentFixture<TodobasicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodobasicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodobasicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
