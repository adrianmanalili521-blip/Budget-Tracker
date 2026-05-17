import React, { useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useAuth } from "../context/AuthContext";

interface BackendTransaction {
  type: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

interface AddItemViewProp {
  handleExit: () => void;
  onSuccess?: () => void;
}

const BACKEND_BASE_URL =
  process.env.EXPO_PUBLIC_BACKEND_URL || "http://localhost:8080";

export default function AddItemView({
  handleExit,
  onSuccess,
}: AddItemViewProp) {
  const { token } = useAuth();

  const [step, setStep] = useState<"select" | "form">("select");
  const [selectedType, setSelectedType] = useState<"income" | "expense">(
    "expense"
  );

  const [selectedCategory, setSelectedCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const formattedDate = date.toISOString().split("T")[0];

  const categories =
    selectedType === "income"
      ? ["Salary", "Allowance", "Gift", "Other"]
      : ["Food", "Transport", "Entertainment", "Bills"];

  function validateAmount() {
    const parsed = parseFloat(amount);

    if (isNaN(parsed) || parsed <= 0) {
      Alert.alert("Invalid Amount", "Enter a valid number.");
      return null;
    }

    return parsed;
  }

  async function sendTransaction(transaction: BackendTransaction) {
    if (!token) {
      throw new Error("User not authenticated.");
    }

    const response = await fetch(`${BACKEND_BASE_URL}/api/transactions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(transaction),
    });

    const text = await response.text();

    if (!response.ok) {
      throw new Error(text || "Failed to save transaction.");
    }

    return text;
  }

  async function handleSubmit() {
    const parsedAmount = validateAmount();
    if (!parsedAmount) return;

    const payload: BackendTransaction = {
      type: selectedType,
      category: selectedCategory,
      amount: parsedAmount,
      description,
      date: formattedDate,
    };

    try {
      await sendTransaction(payload);

      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        onSuccess?.();
        handleExit();
      }, 1500);

      setAmount("");
      setDescription("");
    } catch (error) {
      Alert.alert(
        "Save Failed",
        error instanceof Error ? error.message : "Unable to save transaction"
      );
    }
  }

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        {step === "select" ? (
          <>
            <Text style={styles.title}>Choose Transaction Type</Text>

            <Pressable
              style={[styles.optionBtn, styles.incomeBtn]}
              onPress={() => {
                setSelectedType("income");
                setSelectedCategory("Salary");
                setStep("form");
              }}
            >
              <Text style={styles.btnText}>Income</Text>
            </Pressable>

            <Pressable
              style={[styles.optionBtn, styles.expenseBtn]}
              onPress={() => {
                setSelectedType("expense");
                setSelectedCategory("Food");
                setStep("form");
              }}
            >
              <Text style={styles.btnText}>Expense</Text>
            </Pressable>

            <Pressable onPress={handleExit}>
              <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.title}>
              Add {selectedType === "income" ? "Income" : "Expense"}
            </Text>

            <Text style={styles.label}>Category</Text>
            <Picker
              selectedValue={selectedCategory}
              onValueChange={(v) => setSelectedCategory(v)}
            >
              {categories.map((item) => (
                <Picker.Item key={item} label={item} value={item} />
              ))}
            </Picker>

            <Text style={styles.label}>Amount</Text>
            <TextInput
              style={styles.input}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="Enter amount"
            />

            <Text style={styles.label}>Date</Text>
            <Pressable
              style={styles.dateBtn}
              onPress={() => setShowPicker(true)}
            >
              <Text>{formattedDate}</Text>
            </Pressable>

            {showPicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={(event, selectedDate) => {
                  setShowPicker(false);
                  if (selectedDate) setDate(selectedDate);
                }}
              />
            )}

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.input}
              value={description}
              onChangeText={setDescription}
              placeholder="Enter description"
            />

            <Pressable style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.btnText}>Add Transaction</Text>
            </Pressable>

            <Pressable onPress={() => setStep("select")}>
              <Text style={styles.cancel}>Back</Text>
            </Pressable>
          </>
        )}
      </View>

      <Modal visible={showSuccess} transparent animationType="fade">
        <View style={styles.successOverlay}>
          <View style={styles.successBox}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Transaction Added
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  modal: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  optionBtn: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },

  incomeBtn: {
    backgroundColor: "#4CAF50",
  },

  expenseBtn: {
    backgroundColor: "#F44336",
  },

  submitBtn: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  label: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#f7f7f7",
  },

  dateBtn: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    backgroundColor: "#f7f7f7",
  },

  cancel: {
    textAlign: "center",
    marginTop: 14,
    color: "gray",
    fontWeight: "600",
  },

  successOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  successBox: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 16,
  },
});