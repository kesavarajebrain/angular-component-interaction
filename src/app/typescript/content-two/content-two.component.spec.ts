import { NO_ERRORS_SCHEMA } from "@angular/core";
import { ContentTwoComponent } from "./content-two.component";
import { ComponentFixture, TestBed } from "@angular/core/testing";

describe("ContentTwoComponent", () => {

  let fixture: ComponentFixture<ContentTwoComponent>;
  let component: ContentTwoComponent;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
      ],
      declarations: [ContentTwoComponent]
    });

    fixture = TestBed.createComponent(ContentTwoComponent);
    component = fixture.componentInstance;

  });

  it("should be able to create component instance", () => {
    expect(component).toBeDefined();
  });
  
});
