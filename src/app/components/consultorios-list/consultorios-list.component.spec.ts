import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultoriosListComponent } from './consultorios-list.component';

describe('ConsultoriosListComponent', () => {
  let component: ConsultoriosListComponent;
  let fixture: ComponentFixture<ConsultoriosListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultoriosListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ConsultoriosListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
