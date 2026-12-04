import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityDataPanelComponent } from './community-data-panel.component';
import {ActivatedRoute} from '@angular/router';
import {MOCKACTIVATEDROUTE} from '../../../../test/mock-activate-route';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import {ApolloTestingModule} from 'apollo-angular/testing';
import {AngularFireModule} from '@angular/fire/compat';
import {COMMON_CONFIG} from '../../../../test/test-config';
import {RouterTestingModule} from '@angular/router/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('CommunityDataPanelComponent', () => {
  let component: CommunityDataPanelComponent;
  let fixture: ComponentFixture<CommunityDataPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [ApolloTestingModule,
        RouterTestingModule,
        AngularFireModule.initializeApp(COMMON_CONFIG)],
    providers: [
        { provide: ActivatedRoute, useValue: MOCKACTIVATEDROUTE },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CommunityDataPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
