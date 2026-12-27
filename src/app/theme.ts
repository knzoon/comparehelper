import {definePreset, palette} from "@primeuix/themes";
import Lara from "@primeuix/themes/lara";

// Lara with the blue from the old saga-blue theme
const blue = palette("#2196f3");

export const CompareHelperTheme = definePreset(Lara, {
  primitive: {blue},
  semantic: {primary: blue}
});
