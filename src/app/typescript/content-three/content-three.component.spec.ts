import { NO_ERRORS_SCHEMA } from "@angular/core";
import { ContentThreeComponent } from "./content-three.component";
import { ComponentFixture, TestBed } from "@angular/core/testing";

describe("ContentThreeComponent", () => {

  let fixture: ComponentFixture<ContentThreeComponent>;
  let component: ContentThreeComponent;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
      ],
      declarations: [ContentThreeComponent]
    });

    fixture = TestBed.createComponent(ContentThreeComponent);
    component = fixture.componentInstance;

  });

  it("should be able to create component instance", () => {
    expect(component).toBeDefined();
  });
  
});
