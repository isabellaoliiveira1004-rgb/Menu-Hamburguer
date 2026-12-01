import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  // =====================================================
  // GERAL
  // =====================================================

  container: {
    flex: 1,
    backgroundColor: "#5f1a1a",
    padding: 10,
    paddingTop: 40,
    paddingBottom: 40,
  },

  title: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  cartText: {
    color: "#fff",
    fontWeight: "bold",
  },

  // =====================================================
  // CARDS DO MENU
  // =====================================================

  card: {
    backgroundColor: "#752323",
    borderRadius: 15,
    padding: 10,
    marginBottom: 12,
    width: "48%",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  image: {
    width: "100%",
    height: 100,
    borderRadius: 10,
    marginBottom: 8,
  },

  name: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },

  ingredients: {
    color: "#d9d9d9",
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
    marginHorizontal: 10,
  },

  readMore: {
    color: "#f7b347",
    fontWeight: "bold",
    marginTop: 4,
    marginBottom: 4,
    textAlign: "center",
  },

  price: {
    color: "#f29e38",
    marginVertical: 5,
  },

  button: {
    backgroundColor: "#f8b358",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },

  showButton: {
    flex: 1,
    height: 54,
    backgroundColor: "#f29e38",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  showButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  actionButtons: {
    flexDirection: "row",
    alignItems: "stretch",
    width: "100%",
    gap: 10,
    marginTop: 15,
    marginBottom: 10,
  },

  categoryButton: {
    backgroundColor: "#f29e38",
    height: 36,
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  categorySelected: {
    backgroundColor: "#040404",
  },

  categoryText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    lineHeight: 16,
    includeFontPadding: false,
    textAlignVertical: "center",
  },

  // =====================================================
  // CARRINHO
  // =====================================================

  cartTitle: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 10,
  },

  empty: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 200,
    opacity: 0.35,
  },

  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#762222",
    padding: 8,
    borderRadius: 8,
    marginBottom: 5,
  },

  cartItemText: {
    color: "#fff",
  },

  remove: {
    color: "#eee3d6",
    fontWeight: "bold",
  },

  clearButton: {
    backgroundColor: "#f8ecde",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },

  clearText: {
    color: "#fff",
    fontWeight: "bold",
  },

  footer: {
    position: "absolute",
    bottom: 40,
    left: 15,
    right: 15,
  },

  checkoutButton: {
    backgroundColor: "#f29e38",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  quantityButton: {
    backgroundColor: "#f29e38",
    width: 25,
    height: 25,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  quantityText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  quantityValue: {
    color: "#fff",
    fontSize: 18,
    marginHorizontal: 1,
  },

  // =====================================================
  // INPUT / CUPOM
  // =====================================================

  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  label: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 6,
  },

  row: {
    flexDirection: "row",
  },

  couponContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },

  couponText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  couponInput: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 45,
    marginRight: 10,
  },

  couponButton: {
    backgroundColor: "#5bcf47",
    paddingHorizontal: 15,
    height: 45,
    justifyContent: "center",
    borderRadius: 8,
  },

  // =====================================================
  // PAGAMENTO
  // =====================================================

  paymentBox: {
    backgroundColor: "#752323",
    padding: 15,
    borderRadius: 12,
    marginHorizontal: 10,
    marginBottom: 15,
  },

  paymentTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  paymentOption: {
    backgroundColor: "#962e2e",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  paymentSelected: {
    borderWidth: 2,
    borderColor: "#22c55e",
    backgroundColor: "#14532d",
  },

  paymentText: {
    color: "#fff",
    fontSize: 16,
  },

  confirmButton: {
    backgroundColor: "#29af3d",
    padding: 14,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center",
  },

  confirmButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "85%",
    backgroundColor: "#782a2a",
    borderRadius: 20,
    padding: 20,
  },

  cancelText: {
    color: "#facc15",
    textAlign: "center",
    marginTop: 15,
    fontWeight: "bold",
  },

  summaryText: {
    color: "#fff",
    fontSize: 16,
    marginTop: 10,
  },

  summaryItems: {
    color: "#cbd5e1",
    marginTop: 8,
    lineHeight: 22,
  },

  summaryTotal: {
    color: "#22c55e",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },

  // =====================================================
  // HISTÓRICO
  // =====================================================

  historyContainer: {
    marginTop: 20,
    marginBottom: 120,
    paddingBottom: 120,
  },

  historyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 12,
  },

  historyEmpty: {
    color: "#999",
  },

  historyCard: {
    backgroundColor: "#752323",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
  },

  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  orderNumber: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  historyDate: {
    color: "#f29e38",
    marginBottom: 6,
  },

  historyDelivery: {
    color: "#38bdf8",
    marginBottom: 5,
  },

  historyPayment: {
    color: "#facc15",
    marginBottom: 8,
    fontWeight: "bold",
  },

  historyItems: {
    color: "#fff",
    marginBottom: 6,
    lineHeight: 22,
  },

  historyTotal: {
    color: "#52b038",
    fontWeight: "bold",
    fontSize: 16,
  },

  // =====================================================
  // CARD DE PEDIDO
  // =====================================================

  orderCard: {
    backgroundColor: "#752323",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  orderStatus: {
    color: "#16a34a",
    fontWeight: "bold",
  },

  orderDate: {
    marginTop: 8,
    color: "#f29e38",
  },

  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },

  orderItems: {
    color: "#d9d9d9",
  },

  orderTotal: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },

  emptyHistory: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },

  emptyHistoryIcon: {
    fontSize: 60,
    marginBottom: 20,
  },

  emptyHistoryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },

  emptyHistoryText: {
    textAlign: "center",
    color: "#cbd5e1",
    marginTop: 10,
  },

  // =====================================================
  // ACOMPANHAMENTO DO PEDIDO
  // =====================================================

  trackingContainer: {
    marginTop: 20,
  },

  trackingTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  trackingStatus: {
    marginTop: 15,
    color: "#22c55e",
    fontSize: 16,
    fontWeight: "bold",
  },

  // =====================================================
  // DETALHES DO PEDIDO
  // =====================================================

  detailsBox: {
    backgroundColor: "#752323",
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
  },

  detailsLabel: {
    fontSize: 13,
    color: "#cbd5e1",
    marginTop: 10,
  },

  detailsOrderNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
  },

  detailsValue: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5,
  },

  detailsStatus: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#16a34a",
    marginTop: 5,
  },

  detailsSectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
  },

  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#962e2e",
  },

  detailItemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },

  detailItemQuantity: {
    color: "#cbd5e1",
    marginTop: 4,
  },

  detailItemPrice: {
    fontWeight: "bold",
    color: "#f29e38",
  },

  totalBox: {
    backgroundColor: "#752323",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  totalLabel: {
    color: "#fff",
    fontSize: 18,
  },

  totalValue: {
    color: "#f29e38",
    fontSize: 22,
    fontWeight: "bold",
  },

  historyButton: {
    flex: 1,
    height: 54,
    backgroundColor: "#752323",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  historyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  // =====================================================
  // TELA DE CARTÃO DE CRÉDITO
  // =====================================================

  cardContainer: {
    height: 210,
    marginBottom: 25,
    perspective: 1000,
  },

  cardFace: {
    position: "absolute",
    width: "100%",
    height: 210,
    backfaceVisibility: "hidden",
  },

  cardBack: {
    backgroundColor: "#752323",
    borderRadius: 20,
    overflow: "hidden",
  },

  cardPreview: {
    width: "100%",
    height: 210,
    borderRadius: 20,
    padding: 20,
    justifyContent: "space-between",
    overflow: "hidden",
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 8,
    },
  },

  shine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
  },

  chip: {
    width: 55,
    height: 40,
    backgroundColor: "#facc15",
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: "center",
    overflow: "hidden",
  },

  chipLine: {
    height: 1,
    backgroundColor: "#a16207",
    marginVertical: 5,
  },

  brandBox: {
    position: "absolute",
    right: 20,
    top: 20,
  },

  brand: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  cardNumber: {
    color: "#fff",
    fontSize: 20,
    letterSpacing: 2,
    fontWeight: "bold",
    width: "100%",
    textAlign: "center",
    includeFontPadding: false,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cardName: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },

  cardDate: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  blackStripe: {
    height: 45,
    backgroundColor: "#000",
    marginTop: 30,
  },

  cvvBox: {
    backgroundColor: "#fff",
    marginTop: 25,
    marginHorizontal: 25,
    padding: 10,
    borderRadius: 8,
  },

  cvvLabel: {
    color: "#64748b",
    fontSize: 12,
  },

  cvvValue: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },

  // =====================================================
  // CARTÃO SALVO
  // =====================================================

  savedCardBox: {
    backgroundColor: "#752323",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#22c55e",
  },

  savedCardTitle: {
    color: "#22c55e",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  savedCardInfo: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 6,
  },

  savedCardName: {
    color: "#cbd5e1",
    fontSize: 14,
    marginBottom: 15,
  },

  useSavedButton: {
    backgroundColor: "#22c55e",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
  },

  useSavedButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },

  changeCardText: {
    color: "#38bdf8",
    textAlign: "center",
    marginTop: 15,
    fontWeight: "bold",
  },

  savedPaymentBox: {
    backgroundColor: "#752323",
    borderRadius: 18,
    padding: 20,
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#22c55e",
  },

  savedPaymentTitle: {
    color: "#22c55e",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  savedPaymentCard: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 6,
  },

  savedPaymentName: {
    color: "#cbd5e1",
    fontSize: 14,
    marginBottom: 15,
  },

  // =====================================================
  // CARTÕES SALVOS - LISTA
  // =====================================================

  savedCardItem: {
    backgroundColor: "#752323",
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },

  savedCardSelect: {
    flex: 1,
    padding: 15,
  },

  savedCardValidity: {
    color: "#cbd5e1",
    fontSize: 13,
    marginTop: 5,
  },

  deleteCardButton: {
    width: 55,
    alignSelf: "stretch",
    backgroundColor: "#7f1d1d",
    justifyContent: "center",
    alignItems: "center",
  },

  deleteCardText: {
    fontSize: 20,
  },

  // =====================================================
  // TELA DE PAGAMENTO APROVADO
  // =====================================================

  successScreen: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#22c55e",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  successCheck: {
    fontSize: 70,
    fontWeight: "bold",
    color: "#fff",
  },

  successScreenTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 12,
  },

  successScreenText: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    opacity: 0.9,
    marginBottom: 30,
  },

  paymentInfoBox: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
  },

  paymentInfoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#752323",
    marginBottom: 15,
  },

  paymentInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },

  paymentInfoLabel: {
    fontSize: 15,
    color: "#64748b",
  },

  paymentInfoValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#752323",
  },

  paymentInfoSuccess: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#16a34a",
  },

  successContinueButton: {
    width: "100%",
    backgroundColor: "#f29e38",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  successContinueButtonText: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#fff",
  },

});

export default styles;