import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModelDetailsComponent } from './model-details.component';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('ModelDetailsComponent', () => {
  let component: ModelDetailsComponent;
  let fixture: ComponentFixture<ModelDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [],
    providers: [
        { provide: MAT_DIALOG_DATA, useValue: { modelChemblId: 'CHEMBL1833' } },
        { provide: MatDialogRef, useValue: {} },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
    ]
})
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelDetailsComponent);
    component = fixture.componentInstance;
    component.modelDetails = {};
    component.modelDetails.references = '';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
