import { CommonModule } from '@angular/common';
import { Component, HostBinding, Input } from '@angular/core';
import { cva, VariantProps } from "class-variance-authority";


const skeleton = cva(["skeleton", "tealui-skeleton"], {
  variants: {
    color: {
      light: ["light"],
      dark: ["dark"],
    },
    width: {
      small: ["width-small"],
      medium: ["width-medium"],
      large: ["width-large"],
      full: ["width-full"],
    },
    height: {
      small: ["height-small"],
      medium: ["height-medium"],
      large: ["height-large"],
      full: ["height-full"],
    },
    animated: {
      false: null,
      true: ["animated"],
    },
    delay: {
      0: null,
      1: ["delay-1"],
      2: ["delay-2"],
      3: ["delay-3"],
      4: ["delay-4"],
      5: ["delay-5"],
    }
  },
  defaultVariants: {
    color: "light",
    width: "medium",
    height: "medium",
  },
});

export type SkeletonProps = VariantProps<typeof skeleton>;

@Component({
  selector: 'tealui-skeleton',
  standalone: true,
  template: `<div></div>`,
  styleUrls: ['./skeleton.scss'],
  imports: [CommonModule]
})
export class TealUISkeletonComponent {

  /**
   * Display the skeleton in light or dark mode.
   * @required
   * @default "light"
   */
  @Input()
  color: SkeletonProps["color"] = "light";

  /**
   *  The width of the skeleton.
   * @required
   * @default "medium"
   */
  @Input()
  width: SkeletonProps["width"] = "medium";

  /**
 * The height of the skeleton.
 * @required
 * @default "medium"
 */
  @Input()
  height: SkeletonProps["width"] = "medium";

  /**
   * Animate the skeleton.
   * @optional
   */
  @Input()
  animated: boolean = true;

  /*
   * Delay the animation
   * @optional
   */
  @Input()
  delay: 0 | 1 | 2 | 3 | 4 | 5 = 0;

  /**
   * Gets the classes for the button.
   */
  @HostBinding('class') protected get classes(): string {
    return skeleton({
      color: this.color,
      width: this.width,
      height: this.height,
      animated: this.animated,
      delay: this.delay,
    });
  }

}
