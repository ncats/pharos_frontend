import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';

import {HelpPanelTriggerComponent} from './help-panel-trigger.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import {ApolloTestingModule} from 'apollo-angular/testing';
import {RouterTestingModule} from '@angular/router/testing';
import {COMMON_CONFIG} from '../../../../../../test/test-config';
import {AngularFireModule} from '@angular/fire/compat';
import {AngularFirestore} from '@angular/fire/compat/firestore';
import {AngularFireAuth} from '@angular/fire/compat/auth';
import {FIRESTORESTUB} from '../../../../../../test/firestore-stub';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('HelpPanelTriggerComponent', () => {
  let component: HelpPanelTriggerComponent;
  let fixture: ComponentFixture<HelpPanelTriggerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
    imports: [ApolloTestingModule,
        RouterTestingModule,
        AngularFireModule.initializeApp(COMMON_CONFIG)],
    providers: [
        AngularFireAuth,
        { provide: AngularFirestore, useValue: FIRESTORESTUB },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HelpPanelTriggerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
