import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularRentalDealsComponent } from './popular-rental-deals.component';

describe('PopularRentalDealsComponent', () => {
  let component: PopularRentalDealsComponent;
  let fixture: ComponentFixture<PopularRentalDealsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PopularRentalDealsComponent]
    });
    fixture = TestBed.createComponent(PopularRentalDealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
