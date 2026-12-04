import {ScrollspyDirective} from './scrollspy.directive';
import {waitForAsync, TestBed} from '@angular/core/testing';
import {SidenavPanelComponent} from '../sidenav-panel.component';

describe('ScrollspyDirective', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({ })
      .compileComponents();
  }));

  it('should create an instance', () => {
    const directive = new ScrollspyDirective(null, null, null, null);
    directive._intersectionObserver = new IntersectionObserver(() => {});
    expect(directive).toBeTruthy();
  });
});
