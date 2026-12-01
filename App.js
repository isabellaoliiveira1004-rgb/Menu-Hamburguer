import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TelaMenu from "./TelaMenu";
import TelaCarrinho from "./TelaCarrinho";
import TelaPagamentoCartao from "./TelaPagamentoCartao";
import TelaPagamentoAprovado from "./TelaPagamentoAprovado";
import TelaHistoricoPedidos from "./TelaHistoricoPedidos";
import TelaDetalhesPedido from "./TelaDetalhesPedido";
import { getOrders } from "./services/servicoPedidos";

const Stack = createNativeStackNavigator();

export default function App() {
  const [cart, setCart] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);

  useEffect(() => {
    async function loadHistory() {
      const orders = await getOrders();
      setOrderHistory(orders);
    }

    loadHistory();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu">
          {(props) => (
            <TelaMenu {...props} cart={cart} setCart={setCart} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Carrinho">
          {(props) => (
            <TelaCarrinho
              {...props}
              cart={cart}
              setCart={setCart}
              orderHistory={orderHistory}
              setOrderHistory={setOrderHistory}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Cartao">
          {(props) => (
            <TelaPagamentoCartao
              {...props}
              setOrderHistory={setOrderHistory}
              setCart={setCart}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="PaymentSuccess"
          component={TelaPagamentoAprovado}
        />

        <Stack.Screen name="OrderHistory">
          {(props) => (
            <TelaHistoricoPedidos
              {...props}
              orderHistory={orderHistory}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="OrderDetails"
          component={TelaDetalhesPedido}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
