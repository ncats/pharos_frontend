import { ComponentFixture, TestBed } from '@angular/core/testing';
import {RouterTestingModule} from '@angular/router/testing';
import {ApolloTestingModule} from 'apollo-angular/testing'; import {COMMON_CONFIG} from '../../../../../test/test-config';

import { SequenceAlignmentsComponent } from './sequence-alignments.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('SequenceAlignmentsComponent', () => {
  let component: SequenceAlignmentsComponent;
  let fixture: ComponentFixture<SequenceAlignmentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [ApolloTestingModule,
        RouterTestingModule],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
})
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SequenceAlignmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
