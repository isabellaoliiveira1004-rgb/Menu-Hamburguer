import React from "react";
import { View, Text, ScrollView } from "react-native";

import styles from "./styles";

export default function TelaDetalhesPedido({ route }) {
  const { order } = route.params || {};

  if (!order) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Pedido não encontrado</Text>
      </View>
    );
  }

  const payment = order.payment || {};
  const items = Array.isArray(order.items) ? order.items : [];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Detalhes do pedido</Text>

      <View style={styles.detailsBox}>
        <Text style={styles.detailsLabel}>Número do pedido</Text>
        <Text style={styles.detailsOrderNumber}>{order.id}</Text>

        <Text style={styles.detailsLabel}>Data</Text>
        <Text style={styles.detailsValue}>{order.date}</Text>

        <Text style={styles.detailsLabel}>Status</Text>
        <Text style={styles.detailsStatus}>{order.status}</Text>
      </View>

      <View style={styles.detailsBox}>
        <Text style={styles.detailsSectionTitle}>Produtos</Text>

        {items.map((item, index) => (
          <View key={`${item.id}-${index}`} style={styles.detailItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.detailItemName}>{item.name}</Text>
              <Text style={styles.detailItemQuantity}>
                Quantidade: {item.quantity}
              </Text>

              {item.adicionaisSelecionados?.map((extra, extraIndex) => (
                <Text
                  key={`${extra.name}-${extraIndex}`}
                  style={styles.detailItemQuantity}
                >
                  + {extra.name} — R$ {Number(extra.price).toFixed(2).replace(".", ",")}
                </Text>
              ))}
            </View>

            <Text style={styles.detailItemPrice}>
              R$ {(
                Number(item.unitTotal ?? item.price ?? 0) *
                Number(item.quantity || 0)
              )
                .toFixed(2)
                .replace(".", ",")}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.detailsBox}>
        <Text style={styles.detailsSectionTitle}>💳 Pagamento</Text>
        <Text style={styles.detailsValue}>
          {payment.method || "Não informado"}
          {payment.brand ? ` · ${payment.brand} •••• ${payment.last4}` : ""}
        </Text>

        <Text style={styles.detailsLabel}>Entrega</Text>
        <Text style={styles.detailsValue}>{order.delivery || "Entrega"}</Text>

        {order.coupon ? (
          <>
            <Text style={styles.detailsLabel}>Cupom</Text>
            <Text style={styles.detailsValue}>
              {order.coupon} ({Number(order.discount || 0)}% OFF)
            </Text>
          </>
        ) : null}

        {order.observation ? (
          <>
            <Text style={styles.detailsLabel}>Observações</Text>
            <Text style={styles.detailsValue}>{order.observation}</Text>
          </>
        ) : null}
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>
          R$ {Number(order.total || 0).toFixed(2).replace(".", ",")}
        </Text>
      </View>
    </ScrollView>
  );
}
