import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";

import styles from "./styles";

import CartaoPedido from "./components/CartaoPedido";

export default function TelaHistoricoPedidos({
    navigation, 
    orderHistory = [],
}) {
    const orders = Array.isArray(orderHistory) ? orderHistory : [];

    return (
        <View style={styles.historyContainer}>
            <Text style={styles.historyTitle}>📋 Meus pedidos</Text>

            {orders.length === 0 ? (
                <View style={styles.emptyHistory}>
                    <Text style={styles.emptyHistoryIcon}>📦</Text>

                    <Text style={styles.emptyHistoryTitle}>Nenhum pedido encontrado</Text>

                    <Text style={styles.emptyHistoryText}>
                        Seus pedidos aparecerão aqui depois de uma compra
                    </Text>
                </View>
            ) : (
                <FlatList
                  data={orders}
                  keyExtractor={(item, index) => String(item.id || index)}
                  renderItem={({ item }) => (
                    <CartaoPedido
                      order={item}
                      onPress={() =>
                        navigation.navigate("OrderDetails", {
                            order: item,
                        })
                      }
                    />
                  )}
                  showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
}