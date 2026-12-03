// Module ID: 565
// Function ID: 6898
// Name: react-native
// Dependencies: [74, 288]
// Exports: AppEntryNotFound

// Module 565 (react-native)
import react_native from "react-native" /* 74 */;
import Fragment from "Fragment" /* 288 */;

const StyleSheet = react_native.StyleSheet;
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f2f2f2" }, errorTitle: { fontSize: 24, fontWeight: "bold", color: "#d32f2f", textAlign: "center", marginBottom: 24 }, errorDescription: { fontSize: 16, color: "#333", textAlign: "center" } });

export function AppEntryNotFound() {
  const jsxs = Fragment.jsxs;
  const View = react_native.View;
  const items = [, ];
  items[0] = <react-native.Text style={closure_2.errorTitle}>{"App entry not found"}</react-native.Text>;
  items[1] = <react-native.Text style={closure_2.errorDescription}>{"The app entry point named \"main\" was not registered. This may be due to an uncaught error thrown from a module's top-level code. Refer to the CLI logs and the native device logs for more detail."}</react-native.Text>;
  return <View style={closure_2.container}>{items}</View>;
}
