import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { UpsetComponent } from './upset.component';

describe('UpsetComponent', () => {
  let component: UpsetComponent;
  let fixture: ComponentFixture<UpsetComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({ })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpsetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
