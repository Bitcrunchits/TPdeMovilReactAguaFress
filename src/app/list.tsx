import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

import { getItems } from "../services/item.service";
import { Item } from "../types/item";
import ItemCard from "../components/ItemCard";
import { theme } from "../constants/theme";

export default function ListScreen() {
  const router = useRouter();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadItems = async () => {
    try {
      const data = await getItems();
      setItems(data);
    } catch (e) {
      setError("No se pudieron cargar los ítems. Reintente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const renderItem = ({ item }: { item: Item }) => (
    <ItemCard
      title={item.title}
      description={item.description}
      priority={item.priority}
      onPress={() => router.push(`/detail/${item.id}`)}
    />
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity onPress={loadItems} style={styles.retryBtn}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={i => i.id}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>No hay ítems.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
  },
  error: {
    color: theme.colors.error,
    marginBottom: theme.spacing.sm,
  },
  retryBtn: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  retryText: { color: "white" },
  empty: {
    textAlign: "center",
    marginTop: theme.spacing.md,
    color: theme.colors.muted,
  },
});