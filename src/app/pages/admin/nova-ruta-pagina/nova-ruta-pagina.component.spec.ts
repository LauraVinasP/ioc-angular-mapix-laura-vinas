import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovaRutaPaginaComponent } from './nova-ruta-pagina.component';

describe('NovaRutaPaginaComponent', () => {
  let component: NovaRutaPaginaComponent;
  let fixture: ComponentFixture<NovaRutaPaginaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovaRutaPaginaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NovaRutaPaginaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
