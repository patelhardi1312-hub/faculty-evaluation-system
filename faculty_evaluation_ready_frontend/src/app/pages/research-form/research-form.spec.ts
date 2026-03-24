import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchForm } from './research-form';

describe('ResearchForm', () => {
  let component: ResearchForm;
  let fixture: ComponentFixture<ResearchForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResearchForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResearchForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
