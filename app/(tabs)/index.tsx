import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Calculator() {
  const [result, setResult] = useState("");

  const handlePress = (value: string) => {
    if (value === "=") {
      try {
        setResult(eval(result).toString()); // evaluates the math expression
      } catch (error) {
        setResult("Error");
      }
    } else if (value === "C") {
      setResult("");
    } else {
      setResult(result + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C"
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.result}>{result}</Text>
      <View style={styles.buttons}>
        {buttons.map((btn, i) => (
          <TouchableOpacity
            key={i}
            style={styles.button}
            onPress={() => handlePress(btn)}
          >
            <Text style={styles.buttonText}>{btn}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#111" },
  result: {
    fontSize: 40,
    color: "white",
    textAlign: "right",
    margin: 20,
    borderBottomWidth: 1,
    borderBottomColor: "gray",
    paddingBottom: 10,
  },
  buttons: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  button: {
    width: "25%",
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "gray",
  },
  buttonText: { fontSize: 30, color: "white" },
});