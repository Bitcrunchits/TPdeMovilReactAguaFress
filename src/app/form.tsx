import React, { useState } from "react";

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { createItem } from "../services/item.service";
import { theme } from "../constants/theme";


export default function FormScreen() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"baja" | "media" | "alta">("media");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (title.trim().length < 3) newErrors.title = "El título debe tener al menos 3 caracteres.";
    if (description.trim().length < 8) newErrors.description = "La descripción debe tener al menos 8 caracteres.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      await createItem({ title, description, priority });
      router.push("/list");
    } catch (e) {
      Alert.alert("Error", "No se pudo guardar el ítem. Reintente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClear = () => {
    setTitle("");
    setDescription("");
    setPriority("media");
    setErrors({});
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Título */}
        <View style={styles.field}>
          <Text style={styles.label}>Título</Text>
          <TextInput
            style={[styles.input, errors.title && styles.inputError]}
            placeholder="Ingrese título"
            value={title}
            onChangeText={setTitle}
          />
          {errors.title && <Text style={styles.error}>{errors.title}</Text>}
        </View>

        {/* Descripción */}
        <View style={styles.field}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.textarea, errors.description && styles.inputError]}
            placeholder="Ingrese descripción"
            multiline
            value={description}
            onChangeText={setDescription}
          />
          {/* Contador de caracteres */}
          <View style={styles.counterContainer}>
            <Text style={styles.counter}>{description.length} / 200</Text>
          </View>
          {errors.description && <Text style={styles.error}>{errors.description}</Text>}
        </View>

        {/* Prioridad */}
        <View style={styles.field}>
          <Text style={styles.label}>Prioridad</Text>
          <View style={styles.priorityGroup}>
            {["baja", "media", "alta"].map(p => (
              <TouchableOpacity
                key={p}
                style={[styles.priorityBtn, priority === p && styles.prioritySelected]}
                onPress={() => setPriority(p as any)}
              >
                <Text style={[styles.priorityText, priority === p && styles.priorityTextSelected]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Botón Guardar */}
        <TouchableOpacity
          style={[styles.saveBtn, (!title || !description || errors.title || errors.description) && styles.disabledBtn]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          <Text style={styles.saveText}>{submitting ? "Guardando…" : "Guardar"}</Text>
        </TouchableOpacity>

        {/* Botón Limpiar */}
        <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
          <Text style={styles.clearText}>Limpiar formulario</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg },
  field: { marginBottom: theme.spacing.md },
  label: { fontWeight: "600", marginBottom: theme.spacing.xs, color: theme.colors.text },
  input: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 8, padding: theme.spacing.sm, backgroundColor: theme.colors.surface, color: theme.colors.text },
  textarea: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 8, padding: theme.spacing.sm, minHeight: 100, backgroundColor: theme.colors.surface, textAlignVertical: "top", color: theme.colors.text },
  inputError: { borderColor: theme.colors.error },
  error: { color: theme.colors.error, marginTop: theme.spacing.xs },
  counterContainer: { alignItems: "flex-end", marginTop: theme.spacing.xs },
  counter: { fontSize: 12, color: theme.colors.muted },
  priorityGroup: { flexDirection: "row", justifyContent: "space-around" },
  priorityBtn: { paddingVertical: 6, paddingHorizontal: 12, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 6 },
  prioritySelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  priorityText: { color: theme.colors.text },
  priorityTextSelected: { color: "white" },
  saveBtn: { backgroundColor: theme.colors.primary, paddingVertical: 12, borderRadius: 8, alignItems: "center" },
  disabledBtn: { opacity: 0.45 },
  saveText: { color: "white", fontWeight: "600" },
  clearBtn: { marginTop: theme.spacing.sm, alignItems: "center" },
  clearText: { color: theme.colors.primary, textDecorationLine: "underline" },
});