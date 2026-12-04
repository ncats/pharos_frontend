import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTablePanelComponent } from './dynamic-table-panel.component';
import {ActivatedRoute} from '@angular/router';
import {MOCKACTIVATEDROUTE} from '../../../../test/mock-activate-route';

describe('DynamicTablePanelComponent', () => {
  let component: DynamicTablePanelComponent;
  let fixture: ComponentFixture<DynamicTablePanelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: ActivatedRoute, useValue: MOCKACTIVATEDROUTE}
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTablePanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
