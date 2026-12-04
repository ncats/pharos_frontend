import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { IlluminationGraphArticleComponent } from './illumination-graph-article.component';

describe('IlluminationGraphArticleComponent', () => {
  let component: IlluminationGraphArticleComponent;
  let fixture: ComponentFixture<IlluminationGraphArticleComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({ })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IlluminationGraphArticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
