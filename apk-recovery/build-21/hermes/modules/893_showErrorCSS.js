// Module ID: 893
// Function ID: 9653
// Name: showErrorCSS
// Dependencies: []
// Exports: LocalSvg, SvgCss, SvgCssUri, SvgWithCss, SvgWithCssUri, WithLocalSvg, inlineStyles, loadLocalRawResource

// Module 893 (showErrorCSS)
function showErrorCSS(LocalSvg, component) {
  throw Error("[react-native-svg] You are trying to import a " + component + " `" + LocalSvg + "` that has been moved to a sub-package. Change your import from `react-native-svg` to `react-native-svg/css`.");
}

export { showErrorCSS };
export function SvgCss() {
  showErrorCSS("SvgCss", "component");
}
export function SvgCssUri() {
  showErrorCSS("SvgCssUri", "component");
}
export function SvgWithCss() {
  showErrorCSS("SvgWithCss", "component");
}
export function SvgWithCssUri() {
  showErrorCSS("SvgWithCssUri", "component");
}
export function inlineStyles() {
  showErrorCSS("inlineStyles", "function");
}
export function LocalSvg() {
  showErrorCSS("LocalSvg", "component");
}
export function WithLocalSvg() {
  showErrorCSS("WithLocalSvg", "component");
}
export function loadLocalRawResource() {
  showErrorCSS("loadLocalRawResource", "function");
}
