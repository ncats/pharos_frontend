import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { RadarChartViewerComponent } from './radar-chart-viewer.component';

describe('RadarChartViewerComponent', () => {
  let component: RadarChartViewerComponent;
  let fixture: ComponentFixture<RadarChartViewerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({ })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RadarChartViewerComponent);
    component = fixture.componentInstance;
    component.data = [[]];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
