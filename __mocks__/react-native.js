const React = require("react");

const View = ({ children, ...props }) => React.createElement("View", props, children);
const Text = ({ children, ...props }) => React.createElement("Text", props, children);
const ScrollView = ({ children, ...props }) => React.createElement("ScrollView", props, children);
const TouchableOpacity = ({ children, onPress, ...props }) => React.createElement("TouchableOpacity", { ...props, onPress }, children);
const TextInput = React.forwardRef(({ value, onChangeText, ...props }, ref) => {
  const handleChange = (event) => {
    if (typeof onChangeText === "function") {
      const text = event?.nativeEvent?.text ?? "";
      onChangeText(text);
    }
  };

  return React.createElement("TextInput", { ref, value, onChangeText: handleChange, ...props });
});

const StyleSheet = {
  create: (styles) => styles,
  flatten: (style) => style,
};

const Platform = {
  OS: "ios",
  select: (obj) => obj.ios ?? obj.default,
};

const Alert = {
  alert: () => {},
};

module.exports = {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Platform,
  Alert,
};
