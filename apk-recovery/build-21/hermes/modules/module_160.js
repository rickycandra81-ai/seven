// Module ID: 160
// Function ID: 2010
// Dependencies: [142, 100, 88]

// Module 160
import _mod88 from "module_88" /* 88 */;
import _mod100 from "module_100" /* 100 */;
import DynamicallyInjectedByGestureHandler from "DynamicallyInjectedByGestureHandler" /* 142 */;

let obj3;
let obj4;
const obj2 = { bubblingEventTypes: { topBlur: { phasedRegistrationNames: { bubbled: "onBlur", captured: "onBlurCapture" } }, topChange: { phasedRegistrationNames: { bubbled: "onChange", captured: "onChangeCapture" } }, topEndEditing: { phasedRegistrationNames: { bubbled: "onEndEditing", captured: "onEndEditingCapture" } }, topFocus: { phasedRegistrationNames: { bubbled: "onFocus", captured: "onFocusCapture" } }, topKeyPress: { phasedRegistrationNames: { bubbled: "onKeyPress", captured: "onKeyPressCapture" } }, topSubmitEditing: { phasedRegistrationNames: { bubbled: "onSubmitEditing", captured: "onSubmitEditingCapture" } }, topTouchCancel: { phasedRegistrationNames: { bubbled: "onTouchCancel", captured: "onTouchCancelCapture" } }, topTouchEnd: { phasedRegistrationNames: { bubbled: "onTouchEnd", captured: "onTouchEndCapture" } }, topTouchMove: { phasedRegistrationNames: { bubbled: "onTouchMove", captured: "onTouchMoveCapture" } } }, directEventTypes: { topScroll: { registrationName: "onScroll" }, topSelectionChange: { registrationName: "onSelectionChange" }, topContentSizeChange: { registrationName: "onContentSizeChange" }, topChangeSync: { registrationName: "onChangeSync" }, topKeyPressSync: { registrationName: "onKeyPressSync" } }, validAttributes: obj3 };
obj3 = { acceptDragAndDropTypes: true, dynamicTypeRamp: true, fontSize: true, fontWeight: true, fontVariant: true, textShadowOffset: obj4, allowFontScaling: true, fontStyle: true, textTransform: true, textAlign: true, fontFamily: true, lineHeight: true, isHighlighted: true, writingDirection: true, textDecorationLine: true, textShadowRadius: true, letterSpacing: true, textDecorationStyle: true, textDecorationColor: { process: _mod88.default }, color: { process: _mod88.default }, maxFontSizeMultiplier: true, textShadowColor: { process: _mod88.default }, editable: true, inputAccessoryViewID: true, inputAccessoryViewButtonLabel: true, caretHidden: true, enablesReturnKeyAutomatically: true, placeholderTextColor: { process: _mod88.default }, clearButtonMode: true, keyboardType: true, selection: true, returnKeyType: true, submitBehavior: true, mostRecentEventCount: true, scrollEnabled: true, selectionColor: { process: _mod88.default }, contextMenuHidden: true, secureTextEntry: true, placeholder: true, autoCorrect: true, multiline: true, numberOfLines: true, textContentType: true, maxLength: true, autoCapitalize: true, keyboardAppearance: true, passwordRules: true, spellCheck: true, selectTextOnFocus: true, text: true, clearTextOnFocus: true, showSoftInputOnFocus: true, autoFocus: true, lineBreakStrategyIOS: true, lineBreakModeIOS: true, smartInsertDelete: true };
obj4 = { diff: _mod100.default };
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
({ process: _mod88.default });
const merged = Object.assign(DynamicallyInjectedByGestureHandler.ConditionallyIgnoredEventHandlers({ onChange: true, onSelectionChange: true, onContentSizeChange: true, onScroll: true, onChangeSync: true, onKeyPressSync: true }));
obj3["disableKeyboardShortcuts"] = true;

export default obj2;
