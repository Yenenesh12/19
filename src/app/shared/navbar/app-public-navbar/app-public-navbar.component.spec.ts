import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppPublicNavbarComponent } from './app-public-navbar.component';

describe('AppPublicNavbarComponent', () => {
  let component: AppPublicNavbarComponent;
  let fixture: ComponentFixture<AppPublicNavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppPublicNavbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppPublicNavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
