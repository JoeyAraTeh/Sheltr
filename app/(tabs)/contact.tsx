import { View, Text } from "react-native";
import globalStyles from "../styles/globalStyles";

export default function ContactScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Contact Us</Text>
      <Text style={globalStyles.text}>Email: support@sheltr.com</Text>
      <Text style={globalStyles.text}>Phone: +63 900 123 4567</Text>
    </View>
  );
}
