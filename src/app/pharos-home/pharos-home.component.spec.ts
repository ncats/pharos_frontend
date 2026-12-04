import {waitForAsync, ComponentFixture, TestBed} from '@angular/core/testing';
import {PharosHomeComponent} from './pharos-home.component';
import {LoadingService} from '../pharos-services/loading.service';

import {APP_BASE_HREF} from '@angular/common';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {RouterModule} from '@angular/router';
import {AngularFirestore} from '@angular/fire/compat/firestore';
import {FIRESTORESTUB} from '../../../test/firestore-stub';
import {ApolloTestingModule} from 'apollo-angular/testing';
import {COMMON_CONFIG} from '../../../test/test-config';
import {AngularFireAuth} from '@angular/fire/compat/auth';
import {AngularFireModule} from '@angular/fire/compat';
import {PharosProfileService} from '../auth/pharos-profile.service';
import {CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA} from '@angular/core';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('PharosHomeComponent', () => {
  let component: PharosHomeComponent;
  let fixture: ComponentFixture<PharosHomeComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
    schemas: [
        NO_ERRORS_SCHEMA,
        CUSTOM_ELEMENTS_SCHEMA
    ],
    imports: [BrowserAnimationsModule,
        ApolloTestingModule,
        RouterModule.forRoot([]),
        AngularFireModule.initializeApp(COMMON_CONFIG)],
    providers: [
        PharosProfileService,
        AngularFireAuth,
        LoadingService,
        { provide: AngularFirestore, useValue: FIRESTORESTUB },
        { provide: APP_BASE_HREF, useValue: '/index' },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting()
    ]
})
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PharosHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
