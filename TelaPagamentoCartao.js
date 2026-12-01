import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  Alert,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as SecureStore from "expo-secure-store";
import { createOrder } from "./services/servicoPedidos";

import styles from "./styles";

export default function TelaPagamentoCartao({
  navigation,
  route,
  setPaymentConfirmed,
  setOrderHistory,
  setCart,
}) {
  const {
    cart = [],
    total = 0,
    coupon = "",
    discount = 0,
    observation = "",
  } = route.params || {};

  const CARDS_KEY = "saved_cards";

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [validity, setValidity] = useState("");
  const [cvv, setCvv] = useState("");

  const [savedCards, setSavedCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [useSavedCard, setUseSavedCard] = useState(false);
  const [savedCvv, setSavedCvv] = useState("");
  const [showNewCardForm, setShowNewCardForm] = useState(false);
  const [cardsLoaded, setCardsLoaded] = useState(false);

  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentResult, setPaymentResult] = useState("");

  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Formata o número do cartão
  const formattedNumber = number
    .replace(/\D/g, "")
    .replace(/(.{4})/g, "$1 ")
    .trim();

  function detectBrand() {
    if (number.startsWith("4")) {
      return "VISA";
    }

    if (number.startsWith("5") || /^2[2-7]/.test(number)) {
      return "MASTERCARD";
    }

    if (number.startsWith("6")) {
      return "ELO";
    }

    if (number.startsWith("3")) {
      return "AMEX";
    }

    return "💳";
  }

  function openNewCardForm() {
    setShowNewCardForm(true);

    setUseSavedCard(false);

    setName("");
    setNumber("");
    setValidity("");
    setCvv("");
  }

  const brand = detectBrand();
  const displayedBrand = brand !== "💳" ? brand : selectedCard?.brand || "💳";

  function getCardColors(cardBrand) {
    switch (cardBrand) {
      case "VISA":
        return ["#2563eb", "#1e3a8a"];

      case "MASTERCARD":
        return ["#ef4444", "#7f1d1d"];

      case "ELO":
        return ["#facc15", "#a16207"];

      case "AMEX":
        return ["#10b981", "#065f46"];

      default:
        return ["#475569", "#1e293b"];
    }
  }

  const cardColors = getCardColors(displayedBrand);

  //ANIMAÇÃO CARTÃO

  function flipCard(showBack) {
    Animated.spring(rotateAnim, {
      toValue: showBack ? 180 : 0,

      friction: 8,

      tension: 40,

      useNativeDriver: true,
    }).start();
  }

  async function saveCard() {
    try {
      const newCard = {
        id: Date.now().toString(),
        name: name.trim(),
        last4: number.slice(-4),
        validity: validity,
        brand: brand !== "💳" ? brand : "💳",
      };

      const savedCards = await SecureStore.getItemAsync(CARDS_KEY);

      const cards = savedCards ? JSON.parse(savedCards) : [];

      const updatedCards = [...cards, newCard];

      await SecureStore.setItemAsync(CARDS_KEY, JSON.stringify(updatedCards));

      setSavedCards(updatedCards);
    } catch (error) {
      console.log("Erro ao salvar cartão:", error);
    }
  }

  async function confirmPayment() {
    // CARTÃO SALVO
    if (useSavedCard) {
      if (!selectedCard) {
        Alert.alert("Cartão", "Selecione um cartão.");

        return;
      }

      if (savedCvv.length !== 3) {
        Alert.alert("CVV inválido", "Digite os 3 números do CVV.");

        return;
      }

      await processPayment();

      return;
    }

    // NOVO CARTÃO

    if (!name.trim()) {
      Alert.alert("Nome inválido", "Digite o nome do titular.");
      return;
    }

    if (number.length !== 16) {
      Alert.alert("Cartão inválido", "Digite os 16 números do cartão.");
      return;
    }

    if (validity.length !== 5) {
      Alert.alert("Validade inválida", "Digite a validade no formato MM/AA.");
      return;
    }

    if (cvv.length !== 3) {
      Alert.alert("CVV inválido", "Digite os 3 números do CVV.");
      return;
    }

    await processPayment();
  }

  useEffect(() => {
    loadCards();
  }, []);

  async function loadCards() {
    try {
      const saved = await SecureStore.getItemAsync(CARDS_KEY);

      if (!saved) {
        setSavedCards([]);
        setCardsLoaded(true);
        setShowNewCardForm(true);
        return;
      }

      const cards = JSON.parse(saved);

      if (Array.isArray(cards) && cards.length > 0) {
        setSavedCards(cards);

        // Existem cartões cadastrados
        // Mostra primeiro a lista de cartões
        setShowNewCardForm(false);
      } else {
        setSavedCards([]);

        // Nenhum cartão cadastrado
        setShowNewCardForm(true);
      }

      setCardsLoaded(true);
    } catch (error) {
      console.log("Erro ao carregar cartões:", error);

      setSavedCards([]);
      setShowNewCardForm(true);
      setCardsLoaded(true);
    }
  }

  async function processPayment() {
    try {
      setProcessingPayment(true);
      setPaymentResult("");

      await new Promise((resolve) => {
        setTimeout(resolve, 2000);
      });

      const approved = Math.random() < 0.8;

      if (!approved) {
        setProcessingPayment(false);
        setPaymentResult("error");
        return;
      }

      const cardLast4 = useSavedCard ? selectedCard.last4 : number.slice(-4);

      const cardBrand = useSavedCard ? selectedCard.brand : brand;

      // CRIA O PEDIDO

      const safeCart = Array.isArray(cart) ? cart : [];

      const order = await createOrder({
        cart: safeCart,
        total: Number(total),
        payment: {
          method: "Crédito",
          brand: cardBrand,
          last4: cardLast4,
        },
        status: "Pago",
        delivery: "Entrega",
        coupon,
        discount,
        observation,
      });

      if (!useSavedCard) {
        await saveCard();
      }

      console.log("Pedido criado com sucesso:", order);

      if (setOrderHistory) {
        setOrderHistory((currentHistory) => [
          order,
          ...(Array.isArray(currentHistory) ? currentHistory : []),
        ]);
      }

      // LIMPA O CARRINHO
      if (setCart) {
        setCart([]);
      }

      setProcessingPayment(false);
      setPaymentResult("success");

      setTimeout(() => {
        navigation.replace("PaymentSuccess", {
          order: order,
        });
      }, 700);
    } catch (error) {
      console.log("Erro ao processar pagamento:", error);

      setProcessingPayment(false);
      setPaymentResult("error");
    }
  }

  if (!cardsLoaded) {
    return (
      <LinearGradient
        colors={["#33d195", "#dde011", "#3c3355"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 18 }}>
            Carregando cartões...
          </Text>
        </View>
      </LinearGradient>
    );
  }

  async function deleteCard(cardId) {
    try {
      const updatedCards = savedCards.filter((card) => card.id !== cardId);

      await SecureStore.setItemAsync(CARDS_KEY, JSON.stringify(updatedCards));

      setSavedCards(updatedCards);

      if (selectedCard?.id === cardId) {
        setSelectedCard(null);
        setUseSavedCard(false);
        setSavedCvv("");
        flipCard(false);
      }

      if (updatedCards.length === 0) {
        setShowNewCardForm(true);
      }
    } catch (error) {
      console.log("Erro ao excluir cartão:", error);

      Alert.alert("Erro", "Não foi possível excluir o cartão.");
    }
  }

  return (
    <LinearGradient
      colors={["#520909", "#67081b", "#6f0f0f"]}
      start={{
        x: 0,
        y: 0,
      }}
      end={{
        x: 1,
        y: 1,
      }}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>💳 Dados do Cartão</Text>

        {savedCards.length > 0 && !useSavedCard && !showNewCardForm && (
          <View style={styles.savedCardBox}>
            <Text style={styles.savedCardTitle}>💳 Cartões salvos</Text>

            {savedCards.map((card, index) => (
              <View
                key={`${card.id || card.last4}-${index}`}
                style={styles.savedCardItem}
              >
                <TouchableOpacity
                  style={styles.savedCardSelect}
                  onPress={() => {
                    setSelectedCard(card);

                    setSavedCvv("");

                    setUseSavedCard(true);
                    setShowNewCardForm(false);

                    flipCard(false);
                  }}
                >
                  <Text style={styles.savedCardInfo}>
                    {card.brand || "💳"} •••• {card.last4}
                  </Text>

                  <Text style={styles.savedCardName}>{card.name}</Text>

                  <Text style={styles.savedCardValidity}>
                    Validade: {card.validity}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteCardButton}
                  onPress={() => {
                    Alert.alert(
                      "Excluir cartão",
                      `Deseja excluir o cartão •••• ${card.last4}?`,
                      [
                        {
                          text: "Cancelar",
                          style: "cancel",
                        },
                        {
                          text: "Excluir",
                          style: "destructive",
                          onPress: () => deleteCard(card.id),
                        },
                      ],
                    );
                  }}
                >
                  <Text style={styles.deleteCardText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity
              style={styles.useSavedButton}
              onPress={() => {
                setSelectedCard(null);
                setUseSavedCard(false);
                setShowNewCardForm(true);

                setName("");
                setNumber("");
                setValidity("");
                setCvv("");
                setSavedCvv("");

                flipCard(false);
              }}
            >
              <Text style={styles.useSavedButtonText}>
                ➕ Cadastrar novo cartão
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* CARTÃO */}

        {(showNewCardForm || useSavedCard) && (
          <View style={styles.cardContainer}>
            {/* FRENTE DO CARTÃO */}
            <Animated.View
              style={[
                styles.cardFace,
                {
                  transform: [
                    {
                      perspective: 1000,
                    },
                    {
                      rotateY: rotateAnim.interpolate({
                        inputRange: [0, 180],
                        outputRange: ["0deg", "180deg"],
                      }),
                    },
                  ],
                },
              ]}
            >
              <LinearGradient
                colors={cardColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.cardPreview}
              >
                <LinearGradient
                  colors={[
                    "transparent",
                    "rgba(255,255,255,0.25)",
                    "transparent",
                  ]}
                  start={{
                    x: 0,
                    y: 0,
                  }}
                  end={{
                    x: 1,
                    y: 1,
                  }}
                  style={styles.shine}
                />
                <View style={styles.chip}>
                  <View style={styles.chipLine} />
                  <View style={styles.chipLine} />
                </View>
                <View style={styles.brandBox}>
                  <Text style={styles.brand}>{displayedBrand}</Text>
                </View>
                <Text style={styles.cardNumber}>
                  {number
                    ? formattedNumber
                    : selectedCard
                      ? `•••• •••• •••• ${selectedCard.last4}`
                      : "0000 0000 0000 0000"}
                </Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardName}>
                    {name || selectedCard?.name || "NOME DO TITULAR"}
                  </Text>

                  <Text style={styles.cardDate}>
                    {validity || selectedCard?.validity || "00/00"}
                  </Text>
                </View>
              </LinearGradient>
            </Animated.View>

            {/* VERSO DO CARTÃO */}
            <Animated.View
              style={[
                styles.cardFace,
                styles.cardBack,
                {
                  transform: [
                    {
                      perspective: 1000,
                    },
                    {
                      rotateY: rotateAnim.interpolate({
                        inputRange: [0, 180],
                        outputRange: ["180deg", "360deg"],
                      }),
                    },
                  ],
                },
              ]}
            >
              <View style={styles.blackStripe} />

              <View style={styles.cvvBox}>
                <Text style={styles.cvvLabel}>CVV</Text>

                <Text style={styles.cvvValue}>
                  {useSavedCard ? savedCvv || "000" : cvv || "000"}
                </Text>
              </View>
            </Animated.View>
          </View>
        )}

        {/* CONFIRMAÇÃO DE CARTÃO SALVO */}

        {useSavedCard && selectedCard && !processingPayment && (
          <View style={styles.savedPaymentBox}>
            <Text style={styles.savedPaymentTitle}>💳 Confirmar pagamento</Text>

            <Text style={styles.savedPaymentCard}>
              {selectedCard.brand || "💳"} •••• {selectedCard.last4}
            </Text>

            <Text style={styles.savedPaymentName}>{selectedCard.name}</Text>

            <Text style={styles.label}>CVV</Text>

            <TextInput
              style={styles.input}
              placeholder="Digite o CVV"
              placeholderTextColor="#999"
              keyboardType="numeric"
              secureTextEntry
              maxLength={3}
              value={savedCvv}
              onFocus={() => flipCard(true)}
              onBlur={() => flipCard(false)}
              onChangeText={(text) => {
                setSavedCvv(text.replace(/\D/g, "").slice(0, 3));
              }}
            />

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={confirmPayment}
              disabled={processingPayment}
            >
              <Text style={styles.confirmButtonText}>
                {processingPayment ? "Processando..." : "Confirmar Pagamento"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setUseSavedCard(false);
                setSelectedCard(null);
                setSavedCvv("");
                flipCard(false);
              }}
            >
              <Text style={styles.changeCardText}>
                ← Voltar para cartões salvos
              </Text>
            </TouchableOpacity>
          </View>
        )}
        {processingPayment && (
          <View style={styles.processingBox}>
            <Text style={styles.processingIcon}>⏳</Text>

            <Text style={styles.processingTitle}>Processando pagamento...</Text>

            <Text style={styles.processingText}>
              Estamos verificando os dados do cartão.
            </Text>
          </View>
        )}

        {paymentResult === "success" && (
          <View style={styles.successBox}>
            <Text style={styles.successIcon}>✅</Text>

            <Text style={styles.successTitle}>Pagamento aprovado!</Text>

            <Text style={styles.successText}>
              Seu pagamento foi autorizado.
            </Text>
          </View>
        )}

        {paymentResult === "error" && (
          <View style={styles.errorBox}>
            <Text style={styles.errorIcon}>❌</Text>

            <Text style={styles.errorTitle}>Pagamento recusado</Text>

            <Text style={styles.errorText}>
              Não foi possível processar o pagamento.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => {
                setPaymentResult("");
              }}
            >
              <Text style={styles.retryButtonText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* FORMULÁRIO DE NOVO CARTÃO */}

        {showNewCardForm && !useSavedCard && (
          <View>
            {/* NOME */}

            <Text style={styles.label}>Nome do Titular</Text>

            <TextInput
              style={styles.input}
              placeholder="Nome impresso no cartão"
              placeholderTextColor="#999"
              value={name}
              autoCapitalize="characters"
              onChangeText={(text) => {
                setName(text.toUpperCase());
              }}
            />

            {/* NÚMERO */}

            <Text style={styles.label}>Número do Cartão</Text>

            <TextInput
              style={styles.input}
              placeholder="0000 0000 0000 0000"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={formattedNumber}
              onChangeText={(text) => {
                const clean = text.replace(/\D/g, "").slice(0, 16);

                setNumber(clean);
              }}
            />

            {/* VALIDADE E CVV */}

            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Validade</Text>

                <TextInput
                  style={styles.input}
                  placeholder="MM/AA"
                  placeholderTextColor="#999"
                  keyboardType="numeric"
                  value={validity}
                  onChangeText={(text) => {
                    let value = text.replace(/\D/g, "").slice(0, 4);

                    if (value.length >= 3) {
                      value = value.substring(0, 2) + "/" + value.substring(2);
                    }

                    setValidity(value);
                  }}
                />
              </View>

              <View style={{ width: 15 }} />

              <View style={{ flex: 1 }}>
                <Text style={styles.label}>CVV</Text>

                <TextInput
                  style={styles.input}
                  placeholder="123"
                  placeholderTextColor="#999"
                  keyboardType="numeric"
                  secureTextEntry
                  maxLength={3}
                  value={cvv}
                  onFocus={() => flipCard(true)}
                  onBlur={() => flipCard(false)}
                  onChangeText={(text) => {
                    setCvv(text.replace(/\D/g, "").slice(0, 3));
                  }}
                />
              </View>
            </View>

            {/* BOTÃO */}

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={confirmPayment}
              disabled={processingPayment}
            >
              <Text style={styles.confirmButtonText}>
                {processingPayment ? "Processando..." : "Confirmar Pagamento"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}