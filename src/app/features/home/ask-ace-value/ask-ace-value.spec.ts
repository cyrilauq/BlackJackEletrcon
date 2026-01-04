import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AskAceValue } from './ask-ace-value';

describe('AskAceValue', () => {
  let component: AskAceValue;
  let fixture: ComponentFixture<AskAceValue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AskAceValue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AskAceValue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
