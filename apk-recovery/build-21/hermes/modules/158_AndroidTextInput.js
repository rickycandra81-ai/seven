// Module ID: 158
// Function ID: 1993
// Name: AndroidTextInput
// Dependencies: [117, 143, 88]

// Module 158 (AndroidTextInput)
import _mod88 from "module_88" /* 88 */;
import unstable_hasStaticViewConfig from "unstable_hasStaticViewConfig" /* 117 */;
import renderElement from "module_143" /* 143 */;

let obj5;
let obj8;
const module_117 = _interopNamespace(unstable_hasStaticViewConfig);
if (!renderElement) {
  obj5 = { default: renderElement };
  const obj6 = { default: renderElement };
} else {
  obj5 = renderElement;
}
let closure_0 = obj5.default({ supportedCommands: ["focus", "blur", "setTextAndSelection"] });
const obj7 = { uiViewClassName: "AndroidTextInput", bubblingEventTypes: { topEndEditing: { phasedRegistrationNames: { bubbled: "onEndEditing", captured: "onEndEditingCapture" } }, topKeyPress: { phasedRegistrationNames: { bubbled: "onKeyPress", captured: "onKeyPressCapture" } }, topSubmitEditing: { phasedRegistrationNames: { bubbled: "onSubmitEditing", captured: "onSubmitEditingCapture" } } }, directEventTypes: { topScroll: { registrationName: "onScroll" } }, validAttributes: obj8 };
obj8 = { acceptDragAndDropTypes: true, maxFontSizeMultiplier: true, adjustsFontSizeToFit: true, minimumFontScale: true, autoFocus: true, placeholder: true, inlineImagePadding: true, contextMenuHidden: true, textShadowColor: { process: _mod88.default }, maxLength: true, selectTextOnFocus: true, textShadowRadius: true, underlineColorAndroid: { process: _mod88.default }, textDecorationLine: true, submitBehavior: true, textAlignVertical: true, fontStyle: true, textShadowOffset: true, selectionColor: { process: _mod88.default }, selectionHandleColor: { process: _mod88.default }, placeholderTextColor: { process: _mod88.default }, importantForAutofill: true, lineHeight: true, textTransform: true, returnKeyType: true, keyboardType: true, multiline: true, color: { process: _mod88.default }, autoComplete: true, numberOfLines: true, letterSpacing: true, returnKeyLabel: true, fontSize: true, onKeyPress: true, cursorColor: { process: _mod88.default }, text: true, showSoftInputOnFocus: true, textAlign: true, autoCapitalize: true, autoCorrect: true, caretHidden: true, secureTextEntry: true, textBreakStrategy: true, onScroll: true, onContentSizeChange: true, disableFullscreenUI: true, includeFontPadding: true, fontWeight: true, fontFamily: true, allowFontScaling: true, onSelectionChange: true, mostRecentEventCount: true, inlineImageLeft: true, editable: true, fontVariant: true, borderBottomRightRadius: true, borderBottomColor: { process: _mod88.default }, borderRadius: true, borderRightColor: { process: _mod88.default }, borderColor: { process: _mod88.default }, borderTopRightRadius: true, borderStyle: true, borderBottomLeftRadius: true, borderLeftColor: { process: _mod88.default }, borderTopLeftRadius: true, borderTopColor: { process: _mod88.default } };
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
let closure_2 = module_117.get("AndroidTextInput", () => obj7);

export default closure_2;
export const Commands = closure_0;
export const __INTERNAL_VIEW_CONFIG = obj7;
