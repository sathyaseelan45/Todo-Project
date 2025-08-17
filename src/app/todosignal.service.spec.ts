import { TestBed } from '@angular/core/testing';

import { TodosignalService } from './todosignal.service';

describe('TodosignalService', () => {
  let service: TodosignalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodosignalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
