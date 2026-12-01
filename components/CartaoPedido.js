import { View, Text, TouchableOpacity } from "react-native";

import styles from "../styles";

export default function CartaoPedido({ order, onPress }) {
  const payment = order.payment || {};

  function getPaymentText() {
    // PIX
    if (payment.method === "Pix") {
      return "📱 Pix";
    }

    // DINHEIRO
    if (payment.method === "Dinheiro") {
      return "💵 Dinheiro";
    }

    // CARTÃO
    if (payment.method === "Crédito") {
      return `💳 ${payment.brand || "Cartão"} •••• ${payment.last4 || "----"}`;
    }

    // Caso exista algum pedido antigo
    if (typeof payment === "string") {
      return `💳 ${payment}`;
    }

    return "Pagamento não informado";
  }

  const total = Number(order.total || 0);

  const itemCount = Array.isArray(order.items) ? order.items.length : 0;

  return (
    <TouchableOpacity
      style={styles.orderCard}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.orderNumber}>{order.id}</Text>

        <Text style={styles.orderStatus}>{order.status || "Pago"}</Text>
      </View>

      <Text style={styles.orderDate}>{order.date || "Data não informada"}</Text>

      {/* PAGAMENTO */}
      <Text style={styles.historyPayment}>{getPaymentText()}</Text>

      <View style={styles.orderFooter}>
        <Text style={styles.orderItems}>{itemCount} item(ns)</Text>

        <Text style={styles.orderTotal}>
          R$ {total.toFixed(2).replace(".", ",")}
        </Text>
      </View>
    </TouchableOpacity>
  );
}