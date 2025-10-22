import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertbookComponent } from './insertbook.component';

describe('InsertbookComponent', () => {
  let component: InsertbookComponent;
  let fixture: ComponentFixture<InsertbookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InsertbookComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsertbookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
