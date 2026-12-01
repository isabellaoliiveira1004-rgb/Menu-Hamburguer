import AsyncStorage from "@react-native-async-storage/async-storage";

const HISTORY_KEY = "@history";

export function generateOrderNumber() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const random = Math.floor(1000 + Math.random() * 9000);

  return `PED-${year}${month}${day}-${random}`;
}

export function formatOrderDate() {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export async function getOrders() {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);

    if (!data) {
      return [];
    }

    const orders = JSON.parse(data);

    if (!Array.isArray(orders)) {
      return [];
    }

    return orders;
  } catch (error) {
    console.log("Erro ao carregar pedidos:", error);

    return [];
  }
}

export async function saveOrders(orders) {
  try {
    if (!Array.isArray(orders)) {
      console.log("Erro: orders não é um array.");
      return;
    }

    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(orders));
  } catch (error) {
    console.log("Erro ao salvar pedidos:", error);
  }
}

export async function createOrder({ cart, total, payment }) {
  const orders = await getOrders();

  const order = {
    id: generateOrderNumber(),

    date: formatOrderDate(),

    status: "Pago",

    total: Number(total) || 0,

    payment: {
      method: payment?.method || "Não informado",
      brand: payment?.brand || "",
      last4: payment?.last4 || "",
    },

    items: Array.isArray(cart)
      ? cart.map((item) => ({
          id: item.id,
          name: item.name,
          quantity: Number(item.quantity) || 0,
          price: Number(item.price) || 0,
        }))
      : [],
  };

  const updatedOrders = [order, ...orders];

  await saveOrders(updatedOrders);

  return order;
}
