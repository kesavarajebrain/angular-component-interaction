import { NO_ERRORS_SCHEMA } from "@angular/core";
import { ContentOneComponent } from "./content-one.component";
import { ComponentFixture, TestBed } from "@angular/core/testing";

describe("ContentOneComponent", () => {

  let fixture: ComponentFixture<ContentOneComponent>;
  let component: ContentOneComponent;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
      ],
      declarations: [ContentOneComponent]
    });

    fixture = TestBed.createComponent(ContentOneComponent);
    component = fixture.componentInstance;

  });

  it("should be able to create component instance", () => {
    expect(component).toBeDefined();
  });
  
});
