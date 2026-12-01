import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
  ScrollView,
  TextInput,
} from "react-native";

import { createOrder } from "./services/servicoPedidos";
import styles from "./styles";

export default function TelaCarrinho({
  navigation,
  cart,
  setCart,
  orderHistory,
  setOrderHistory,
}) {
  const [observation, setObservation] = React.useState("");
  const [coupon, setCoupon] = React.useState("");
  const [discount, setDiscount] = React.useState(0);
  const [payment, setPayment] = React.useState("");
  const [showPayment, setShowPayment] = React.useState(false);
  const [showSummary, setShowSummary] = React.useState(false);
  const [currentOrder, setCurrentOrder] = React.useState(null);
  const [processingOrder, setProcessingOrder] = React.useState(false);

  function increaseQuantity(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: (Number(item.quantity) || 0) + 1 }
          : item,
      ),
    );
  }

  function decreaseQuantity(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: (Number(item.quantity) || 0) - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  const total = cart.reduce((sum, item) => {
    const extrasTotal = Array.isArray(item.adicionaisSelecionados)
      ? item.adicionaisSelecionados.reduce(
          (extraSum, extra) => extraSum + (Number(extra.price) || 0),
          0,
        )
      : 0;

    return (
      sum +
      ((Number(item.price) || 0) + extrasTotal) *
        (Number(item.quantity) || 0)
    );
  }, 0);

  const totalWithDiscount = Math.max(
    0,
    total - (total * discount) / 100,
  );

  function applyCoupon() {
    const normalizedCoupon = coupon.trim().toUpperCase();

    if (normalizedCoupon === "BEMVINDO10") {
      setDiscount(10);
      Alert.alert("Cupom aplicado!", "10% de desconto");
    } else if (normalizedCoupon === "ISA20") {
      setDiscount(20);
      Alert.alert("Cupom aplicado!", "20% de desconto");
    } else {
      setDiscount(0);
      Alert.alert("Cupom inválido");
    }
  }

  const resumoPedido = cart
    .map((item) => {
      const extras = Array.isArray(item.adicionaisSelecionados)
        ? item.adicionaisSelecionados
            .map((extra) => `\n   + ${extra.name}`)
            .join("")
        : "";

      return `${item.name} x${item.quantity}${extras}`;
    })
    .join("\n\n");

  async function finalizarPedido() {
    if (!payment || processingOrder) return;

    try {
      setProcessingOrder(true);

      const order = await createOrder({
        cart,
        total: totalWithDiscount,
        payment: { method: payment },
        status: "Em preparo",
        delivery: "Entrega",
        coupon: coupon.trim().toUpperCase(),
        discount,
        observation: observation.trim(),
      });

      setOrderHistory((currentHistory) => [
        order,
        ...(Array.isArray(currentHistory) ? currentHistory : []),
      ]);

      setCurrentOrder(order);
      setCart([]);
      setPayment("");
      setShowSummary(false);
      setShowPayment(false);
      setObservation("");
      setCoupon("");
      setDiscount(0);

      navigation.replace("PaymentSuccess", { order });
    } catch (error) {
      console.log("Erro ao finalizar pedido:", error);
      Alert.alert(
        "Erro",
        "Não foi possível finalizar o pedido. Tente novamente.",
      );
    } finally {
      setProcessingOrder(false);
    }
  }

  function handlePaymentConfirmation() {
    if (!payment) {
      Alert.alert("Pagamento", "Selecione uma forma de pagamento.");
      return;
    }

    setShowPayment(false);

    if (payment === "Crédito") {
      navigation.navigate("Cartao", {
        cart,
        total: totalWithDiscount,
        coupon: coupon.trim().toUpperCase(),
        discount,
        observation: observation.trim(),
      });
      return;
    }

    setShowSummary(true);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrinho 🛒</Text>

      {currentOrder ? (
        <View style={styles.trackingContainer}>
          <Text style={styles.trackingTitle}>📦 Acompanhamento do pedido</Text>

          <View style={styles.historyCard}>
            <Text style={styles.orderNumber}>Pedido {currentOrder.id}</Text>
            <Text style={styles.historyDate}>⏱️ {currentOrder.date}</Text>
            <Text style={styles.historyPayment}>
              💳 {currentOrder.payment?.method || "Não informado"}
            </Text>
            <Text style={styles.historyItems}>
              {currentOrder.items
                ?.map((item) => `${item.name} x${item.quantity}`)
                .join("\n")}
            </Text>
            <Text style={styles.historyTotal}>
              💰 Total: R$ {Number(currentOrder.total).toFixed(2).replace(".", ",")}
            </Text>
            <Text style={styles.trackingStatus}>
              🛻 Seu pedido está em preparo
            </Text>
          </View>
        </View>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={{ paddingBottom: 180 }}
            showsVerticalScrollIndicator={false}
          >
            <FlatList
              data={cart}
              scrollEnabled={false}
              keyExtractor={(item, index) => `${item.id}-${index}`}
              renderItem={({ item }) => {
                const extrasTotal = Array.isArray(item.adicionaisSelecionados)
                  ? item.adicionaisSelecionados.reduce(
                      (sum, extra) => sum + (Number(extra.price) || 0),
                      0,
                    )
                  : 0;

                const unitTotal = (Number(item.price) || 0) + extrasTotal;

                return (
                  <View style={styles.cartItem}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cartItemText}>{item.name}</Text>

                      {item.adicionaisSelecionados?.map((extra, index) => (
                        <Text key={index} style={{ color: "#fff", fontSize: 12 }}>
                          + {extra.name} — R$ {Number(extra.price).toFixed(2).replace(".", ",")}
                        </Text>
                      ))}

                      <Text style={{ color: "#fdfdfd" }}>
                        R$ {unitTotal.toFixed(2).replace(".", ",")}
                      </Text>
                    </View>

                    <View style={styles.quantityContainer}>
                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => decreaseQuantity(item.id)}
                      >
                        <Text style={styles.quantityText}>-</Text>
                      </TouchableOpacity>

                      <Text style={styles.quantityValue}>{item.quantity}</Text>

                      <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => increaseQuantity(item.id)}
                      >
                        <Text style={styles.quantityText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              }}
              ListEmptyComponent={
                <Text style={styles.empty}>Carrinho vazio</Text>
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Observações do pedido..."
              placeholderTextColor="#999"
              value={observation}
              onChangeText={setObservation}
            />

            <View style={styles.couponContainer}>
              <TextInput
                style={styles.couponInput}
                placeholder="Cupom de desconto"
                placeholderTextColor="#999"
                value={coupon}
                onChangeText={setCoupon}
                autoCapitalize="characters"
              />

              <TouchableOpacity
                style={styles.couponButton}
                onPress={applyCoupon}
              >
                <Text style={styles.couponText}>Aplicar</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.historyContainer}>
              <Text style={styles.historyTitle}>📦 Histórico de Pedidos</Text>

              {orderHistory.length === 0 ? (
                <Text style={styles.historyEmpty}>Nenhum pedido realizado</Text>
              ) : (
                orderHistory.map((order) => (
                  <TouchableOpacity
                    key={order.id}
                    style={styles.historyCard}
                    onPress={() =>
                      navigation.navigate("OrderDetails", { order })
                    }
                  >
                    <View style={styles.historyHeader}>
                      <Text style={styles.orderNumber}>{order.id}</Text>
                      <Text style={styles.orderStatus}>{order.status}</Text>
                    </View>

                    <Text style={styles.historyDate}>{order.date}</Text>
                    <Text style={styles.historyDelivery}>
                      {order.delivery || "Entrega"}
                    </Text>
                    <Text style={styles.historyPayment}>
                      💳 {order.payment?.method || "Não informado"}
                    </Text>
                    <Text style={styles.historyItems}>
                      {order.items
                        ?.map((item) => `${item.name} x${item.quantity}`)
                        .join("\n")}
                    </Text>
                    <Text style={styles.historyTotal}>
                      Total: R$ {Number(order.total).toFixed(2).replace(".", ",")}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity
              style={[
                styles.checkoutButton,
                cart.length === 0 && { backgroundColor: "#555" },
              ]}
              onPress={() => setShowPayment(true)}
              disabled={cart.length === 0}
            >
              <Text style={styles.checkoutText}>
                Finalizar Pedido · R$ {totalWithDiscount.toFixed(2).replace(".", ",")}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <Modal visible={showPayment} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.paymentTitle}>💳 Forma de pagamento</Text>

            {[
              ["Crédito", "💳 Cartão"],
              ["Pix", "📱 Pix"],
              ["Dinheiro", "💵 Dinheiro"],
            ].map(([value, label]) => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.paymentOption,
                  payment === value && styles.paymentSelected,
                ]}
                onPress={() => setPayment(value)}
              >
                <Text style={styles.paymentText}>{label}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handlePaymentConfirmation}
            >
              <Text style={styles.confirmButtonText}>Continuar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowPayment(false)}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showSummary} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.paymentTitle}>Confirmar pedido</Text>

            <Text style={styles.summaryText}>🛒 Itens:</Text>
            <Text style={styles.summaryItems}>{resumoPedido}</Text>

            <Text style={styles.summaryText}>
              🎟️ Cupom: {coupon.trim() || "Nenhum"}
            </Text>

            <Text style={styles.summaryText}>
              📝 Observações: {observation.trim() || "Nenhuma"}
            </Text>

            <Text style={styles.summaryText}>💳 Pagamento: {payment}</Text>

            <Text style={styles.summaryTotal}>
              Total: R$ {totalWithDiscount.toFixed(2).replace(".", ",")}
            </Text>

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={finalizarPedido}
              disabled={processingOrder}
            >
              <Text style={styles.confirmButtonText}>
                {processingOrder ? "Finalizando..." : "Confirmar pedido"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowSummary(false)}
              disabled={processingOrder}
            >
              <Text style={styles.cancelText}>Voltar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}