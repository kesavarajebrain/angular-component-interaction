import { NO_ERRORS_SCHEMA } from "@angular/core";
import { TypescriptComponent } from "./typescript.component";
import { ComponentFixture, TestBed } from "@angular/core/testing";

describe("TypescriptComponent", () => {

  let fixture: ComponentFixture<TypescriptComponent>;
  let component: TypescriptComponent;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
      ],
      declarations: [TypescriptComponent]
    });

    fixture = TestBed.createComponent(TypescriptComponent);
    component = fixture.componentInstance;

  });

  it("should be able to create component instance", () => {
    expect(component).toBeDefined();
  });
  
});
