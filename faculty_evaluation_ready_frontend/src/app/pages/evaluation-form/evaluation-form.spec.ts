import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EvaluationFormComponent } from './evaluation-form.component';

describe('EvaluationFormComponent', () => {

  let component: EvaluationFormComponent;
  let fixture: ComponentFixture<EvaluationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluationFormComponent]   // ✅ use Component name
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvaluationFormComponent); // ✅ correct
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
