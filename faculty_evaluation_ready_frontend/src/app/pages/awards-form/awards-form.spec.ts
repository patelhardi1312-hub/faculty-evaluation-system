import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AwardsForm } from './awards-form';

describe('AwardsForm', () => {
  let component: AwardsForm;
  let fixture: ComponentFixture<AwardsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AwardsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AwardsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
