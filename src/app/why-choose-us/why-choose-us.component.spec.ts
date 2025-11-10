import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WHYCHOOSEUSComponent } from './why-choose-us.component';

describe('WHYCHOOSEUSComponent', () => {
  let component: WHYCHOOSEUSComponent;
  let fixture: ComponentFixture<WHYCHOOSEUSComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WHYCHOOSEUSComponent]
    });
    fixture = TestBed.createComponent(WHYCHOOSEUSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
