import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import styles from "./styles";

export default function TelaPagamentoAprovado({ navigation, route }) {
  const { order } = route.params || {};

  const orderId = order?.id || "Pedido não informado";
  const total = Number(order?.total || 0);
  const status = order?.status || "Pago";
  const payment = order?.payment || {};

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const checkScaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(checkScaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [checkScaleAnim, opacityAnim, scaleAnim]);

  function handleContinue() {
    navigation.reset({
      index: 0,
      routes: [{ name: "Menu" }],
    });
  }

  return (
    <LinearGradient
      colors={["#5f1a1a", "#752323", "#f29e38"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.successScreen,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.successCircle}>
          <Animated.Text
            style={[
              styles.successCheck,
              { transform: [{ scale: checkScaleAnim }] },
            ]}
          >
            ✓
          </Animated.Text>
        </View>

        <Text style={styles.successScreenTitle}>
          {status === "Pago" ? "Pagamento aprovado!" : "Pedido confirmado!"}
        </Text>

        <Text style={styles.successScreenText}>
          Seu pedido foi registrado com sucesso.
        </Text>

        <View style={styles.paymentInfoBox}>
          <Text style={styles.paymentInfoTitle}>Resumo do pedido</Text>

          <View style={styles.paymentInfoRow}>
            <Text style={styles.paymentInfoLabel}>Pedido</Text>
            <Text style={styles.paymentInfoValue}>{orderId}</Text>
          </View>

          <View style={styles.paymentInfoRow}>
            <Text style={styles.paymentInfoLabel}>Status</Text>
            <Text style={styles.paymentInfoSuccess}>{status}</Text>
          </View>

          <View style={styles.paymentInfoRow}>
            <Text style={styles.paymentInfoLabel}>Pagamento</Text>
            <Text style={styles.paymentInfoValue}>
              {payment.method || "Não informado"}
            </Text>
          </View>

          {payment.brand && (
            <View style={styles.paymentInfoRow}>
              <Text style={styles.paymentInfoLabel}>Cartão</Text>
              <Text style={styles.paymentInfoValue}>
                {payment.brand} •••• {payment.last4}
              </Text>
            </View>
          )}

          <View style={styles.paymentInfoRow}>
            <Text style={styles.paymentInfoLabel}>Total</Text>
            <Text style={styles.paymentInfoValue}>
              R$ {total.toFixed(2).replace(".", ",")}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.successContinueButton}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.successContinueButtonText}>Continuar</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}
