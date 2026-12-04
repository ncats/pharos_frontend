import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { PPIDataSourcesArticleComponent } from './ppidata-sources-article.component';

describe('PPIDataSourcesArticleComponent', () => {
  let component: PPIDataSourcesArticleComponent;
  let fixture: ComponentFixture<PPIDataSourcesArticleComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({ })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PPIDataSourcesArticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
