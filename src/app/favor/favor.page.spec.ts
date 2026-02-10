import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavorPage } from './favor.page';

describe('FavorPage', () => {
  let component: FavorPage;
  let fixture: ComponentFixture<FavorPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(FavorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
