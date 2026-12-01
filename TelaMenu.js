
import React, { useState } from "react";

//importa componentes visuais do react native
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity, 
    SafeAreaView,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import styles from "./styles";

const categories = ["Todos", "Porções", "Lanches", "Pão Ciabatta", "Lanches Doces", "Sobremesas", "Bebidas"];

const hamburguers = [
    {
        id: "1",
        name: "X-Burguer",
        price: 15.9, 
        category: "Lanches",
        ingredients: "Hambúrguer, alface, cheddar, bacon e molho especial",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cebola", price: 2.5 },
    { name: "Cheddar", price: 2.5 }
        ],
        image: require("./assets/burgers/burger1.png"),
    },
    {
        id: "2",
        name: "X-Bacon",
        price: 18.5, 
        category: "Lanches",
        ingredients: "Hambúrguer, Queijo, Bacon, Alface, Tomate e Maionese",
        adicionais: [
    { name: "Catupiry", price: 3.0 },
    { name: "Cebola", price: 2.5 },
    { name: "Cheddar", price: 2.5 }
        ],
        image: require("./assets/burgers/burger2.png"),
    },
    {
        id: "3",
        name: "X-Tudo",
        price: 35.0,
        category: "Lanches",
        ingredients: "2 hambúrgueres, Queijo, Presunto, Bacon, Ovo, Alface, Tomate, Milho e Batata palha",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cebola", price: 2.5 },
    { name: "Cheddar", price: 2.5 }
        ],
        image: require("./assets/burgers/burger3.png"),
    },

    {
        id: "4",
        name: "Cheddar",
        price: 22.5, 
        category: "Lanches",
        ingredients: " 3 Hambúrgueres, Muito cheddar, Bacon (opcional), Cebola caramelizada (opcional)",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cebola", price: 2.5 },
    { name: "Cheddar", price: 2.5 }
        ],
        image: require("./assets/burgers/burger9.jpg"),
    },

    {
        id: "5",
        name: "Quatro Queijos",
        price: 27.0,
        category: "Lanches",
        ingredients: "Hambúrguer, Mussarela, Gorgonzola, Catupiry, Parmesão e Orégano",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cebola", price: 2.5 },
    { name: "Cheddar", price: 2.5 }
        ],
        image: require("./assets/burgers/burger8.png"),
    },

    {
        id: "6",
        name: "Catupiry",
        price: 25.0,
        category: "Lanches",
        ingredients: " Hambúrguer, Catupiry, Cebola Crispy, Cheddar e Maionese",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cebola", price: 2.5 },
    { name: "Cheddar", price: 2.5 }
        ],
        image: require("./assets/burgers/burger10.jpg"),
    },

    {
        id: "7",
        name: "Contra-Filé",
        price: 28.5,
        category: "Pão Ciabatta",
        ingredients: "Contra filé, Queijo Prato, Alface, Maionese e Cebola roxa",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Presunto", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/paociabatta/burger4.png"),
    },
    {
        id: "8",
        name: "Frango",
        price: 20.0,
        category: "Pão Ciabatta",
        ingredients: "Frango, Tomate, Alface, Queijo, Cebola Roxa e Maionese",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Presunto", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/paociabatta/burger5.png"),
    },
    {
        id: "9",
        name: "Italiano",
        price: 19.9,
        category: "Pão Ciabatta",
        ingredients: "Molho Pesto, Abobrinha, Beringela e Cebola roxa",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Presunto", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/paociabatta/burger9.png"),
    },

    {
        id: "10",
        name: "Rosbife com rúcula",
        price: 20.0,
        category: "Pão Ciabatta",
        ingredients: "Rosbife, Rúcula e Cebola Roxa",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Presunto", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/paociabatta/burger1.jpg"),
    },

    {
        id: "11",
        name: "Frios ",
        price: 18.0,
        category: "Pão Ciabatta",
        ingredients: "Presunto, Mussarela, Salame, Tomate, Pimentão e Cebola roxa",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Presunto", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/paociabatta/burger2.jpg"),
    },

    {
        id: "12",
        name: "Americano ",
        price: 23.5,
        category: "Pão Ciabatta",
        ingredients: "Frango, Tomate seco, Catupiry e Pimentão Verde",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Presunto", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/paociabatta/burger3.jpg"),
    },


    {
    id: "13",
        name: "Batata frita",
        price: 25.0,
        category: "Porções",
        image: require("./assets/porcoes/porcao1.jpg"),
    },

    {
    id: "14",
        name: "Batata frita com cheddar e bacon",
        price: 30.5,
        category: "Porções",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cheddar", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/porcoes/porcao3.jpg"),
    },
    
    {
    id: "15",
        name: "Anel de cebola",
        price: 27.0,
        category: "Porções",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cheddar", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/porcoes/porcao2.png"),
    },

    {
    id: "16",
        name: "Mini pastel (12UN)",
        price: 25.0,
        category: "Porções",
        ingredients: "Queijo e Carne moída",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cheddar", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/porcoes/porcao4.jpg"),
    },

    {
    id: "17",
        name: "Esbanjo",
        price: 80.0,
        category: "Porções",
        ingredients: "Batata frita, Contra-Filé, Torresmo e Linguiça",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cheddar", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/porcoes/porcao5.jpg"),
    },

    {
    id: "18",
        name: "Tilápia",
        price: 37.5,
        category: "Porções",
        adicionais: [
    { name: "Bacon", price: 3.0 },
    { name: "Cheddar", price: 2.5 },
    { name: "Catupiry", price: 2.5 }
        ],
        image: require("./assets/porcoes/porcao6.jpg"),
    },



    {
        id: "19",
        name: "Chocolate com Morango",
        price: 29.0,
        category: "Lanches Doces",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 }
    
        ],
        image: require("./assets/doces/burger6.jpg"),
    },
    {
        id: "20",
        name: "Oreo",
        price: 28.5,
        category: "Lanches Doces",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 }
    
        ],
        image: require("./assets/doces/burger7.jpg"),
    },

    {
        id: "21",
        name: "Ninho com nutella",
        price: 30.0,
        category: "Lanches Doces",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 }
    
        ],
        image: require("./assets/doces/burger5.jpg"),
    },
    
    {
        id: "22",
        name: "Banoffe",
        price: 27.0,
        category: "Lanches Doces",
        ingredients: "Banana e Doce de Leite",
        adicionais: [
    { name: "Doce de Leite", price: 3.0 },
    { name: "Canela", price: 2.5 }
    
        ],
        image: require("./assets/doces/burger8.jpg"),
    },

    {
        id: "23",
        name: "Churros",
        price: 15.0,
        category: "Sobremesas",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 }
    
        ],
        image: require("./assets/sobremesas/sobre1.jpg"),
    },

    {
        id: "24",
        name: "Brownnie com sorvete",
        price: 18.0,
        category: "Sobremesas",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 },
    { name: "Bola de sorvete", price: 1.5}
    
        ],
        image: require("./assets/sobremesas/sobre2.jpg"),
    },

    {
        id: "25",
        name: "Milk Shake - Ovomaltine",
        price: 13.0,
        category: "Sobremesas",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 }
    
        ],
        image: require("./assets/sobremesas/sobre3.jpg"),
    },

    {
        id: "26",
        name: "Milk Shake - Morango",
        price: 13.0,
        category: "Sobremesas",
        adicionais: [
    { name: "Nutella", price: 3.0 },
    { name: "Creme de ninho", price: 2.5 }
    
        ],
        image: require("./assets/sobremesas/sobre4.jpg"),
    },




    {
        id: "27",
        name: "Refrigerante Lata",
        price: 6.0,
        category: "Bebidas",
        ingredients: "Coca-Cola, Coca-Cola Zero, Guaraná, Sprite, Fanta",
        image: require("./assets/bebidas/refri1.png"),
    },

    {
        id: "28",
        name: "Suco Natural",
        price: 8.0,
        category: "Bebidas",
        ingredients: "Laranja, Limão, Maracujá, Morango, Abacaxi e Acerola",
        image: require("./assets/bebidas/bebida9.jpg"),
    },

    {
        id: "29",
        name: "Drinks Alcoólicos",
        price: 12.0,
        category: "Bebidas",
        ingredients: "Lagoa Azul, Sex on the beach, Moscow Mule, Caipirinha Morango, Limão, Maracujá, Espanhola e Vodka",
        image: require("./assets/bebidas/refri4.png"),
    },

     {
        id: "30",
        name: "Chopp (copo) ",
        price: 10.0,
        category: "Bebidas",
        image: require("./assets/bebidas/bebida5.jpg"),
    },
    
    {
    id: "31",
        name: "Água com gás",
        price: 3.0,
        category: "Bebidas",
        image: require("./assets/bebidas/refri2.png"),
    },
    {
        id: "32",
        name: "Água ",
        price: 2.5,
        category: "Bebidas",
        image: require("./assets/bebidas/refri3.png"),
    },
];

export default function TelaMenu({ navigation, cart, setCart }) {

   const [selectedCategory, setSelectedCategory] = useState("Todos");
   const [selectedExtras, setSelectedExtras] = useState({}); //items extras
   const [expandedItems, setExpandedItems] = useState({}); //LER MAIS 
   const [darkMode, setDarkMode] = useState(true); //modo escuro
   
   function addToCart(item) {

      // verifica se item já existe no carrinho 
      const existingItem = cart.find(product => product.id === item.id);

      if (existingItem) {

   const updatedCart = cart.map(product =>
      product.id === item.id
         ? {
             ...product,
             quantity: product.quantity + 1,
             adicionaisSelecionados:
               item.adicionaisSelecionados || [],
           }
         : product
   );

   setCart(updatedCart);

        

      } else {

         //adiciona novo item
         setCart([
  ...cart,
  {
    ...item,
    quantity: 1,
    adicionaisSelecionados: item.adicionaisSelecionados || [],
  },
]);
    }
}

    const filteredItems = 
      selectedCategory === "Todos"
        ? hamburguers
        : hamburguers.filter((item) => item.category === selectedCategory);

    return (
        //<SafeAreaView style={styles.container}>
        <LinearGradient
           colors={
    darkMode
      ? ["#520909", "#67081b", "#6f0f0f"]
      : ["#370a0a", "#370a0a", "#370a0a"]
  }
           start={{ x: 1, y: 0 }}
           end={{ x: 1, y: 1 }}
           style={styles.container}
        >
        <Text
  style={[
    styles.title,
    { color: darkMode ? "#fff" : "#fafafa" }
  ]}
>
  🍔 Hamburgueria
</Text>

           

           <TouchableOpacity
  style={styles.themeButton}
  onPress={() => setDarkMode(!darkMode)}
>
  <Text style={styles.themeButtonText}>
    {darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
  </Text>
</TouchableOpacity>


           <View style={styles.actionButtons}>

  <TouchableOpacity
    style={styles.showButton}
    onPress={() => navigation.navigate("Carrinho")}
  >
    <Text style={styles.showButtonText}>
      🛒 Ver Carrinho ({cart.length})
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.historyButton}
    onPress={() => navigation.navigate("OrderHistory")}
  >
    <Text style={styles.historyButtonText}>
      📋 Meus pedidos
    </Text>
  </TouchableOpacity>

</View>

            <FlatList
              data={filteredItems}
              keyExtractor={(item) => item.id}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              columnWrapperStyle={{ justifyContent: "space-between" }}
             

              ListHeaderComponent={
                <FlatList
                  data={categories}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => item}
                  contentContainerStyle={{ alignItems: "center", marginBottom: 10 }}

                  renderItem={({ item }) => (
                    <TouchableOpacity
                     style={[
                        styles.categoryButton, 
                        selectedCategory === item && styles.categorySelected
                     ]}
                     onPress={() => setSelectedCategory(item)} 
                    >
                     <Text style={styles.categoryText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
            }

            renderItem={({ item }) => (
                <View style={styles.card}>

                    <Image source={item.image} style={styles.image} />

                    <Text style={styles.name}>{item.name}</Text>

                    {item.ingredients && (
                      <>
                        <Text
                          style={styles.ingredients}
                          numberOfLines={expandedItems[item.id] ? 0 : 1}
                        >
                          {item.ingredients}
                        </Text>

                        

                        <TouchableOpacity //ler mais
                          onPress={() =>
                            setExpandedItems({
                              ...expandedItems,
                              [item.id]: !expandedItems[item.id],
                            })
                          }
                        >
                          <Text style={styles.readMore}>
                            {expandedItems[item.id] ? "Ler menos" : "Ler mais"}
                          </Text>
                        </TouchableOpacity>
                      </>
                    )}

                    {item.adicionais?.map((extra, index) => (
  <TouchableOpacity
  key={index}
  style={{
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  }}
  onPress={() => {
    const currentExtras = selectedExtras[item.id] || [];

    const alreadySelected = currentExtras.some(
      (e) => e.name === extra.name
    );

    setSelectedExtras({
      ...selectedExtras,
      [item.id]: alreadySelected
        ? currentExtras.filter((e) => e.name !== extra.name)
        : [...currentExtras, extra],
    });
  }}
>
  <View
    style={{
      width: 18,
      height: 18,
      borderWidth: 1,
      borderColor: "#fff",
      marginRight: 8,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {(selectedExtras[item.id] || []).some(
      (e) => e.name === extra.name
    ) && <Text style={{ color: "#00ff00" }}>✓</Text>}
  </View>

  <Text style={{ color: "#fff", fontSize: 12 }}>
    {extra.name} (R$ {extra.price.toFixed(2)})
  </Text>
</TouchableOpacity>
  
))}

                    <Text style={styles.price}>
                        R$ {item.price.toFixed(2)}
                    </Text>

                    <TouchableOpacity
                      style={styles.button}
                      onPress={() =>
  addToCart({
    ...item,
    adicionaisSelecionados: selectedExtras[item.id] || [],
  })
}
                    >
                        <Text style={styles.buttonText}>Adicionar</Text>
                    </TouchableOpacity>

                </View>
            )}
        />

        </LinearGradient>
    );
}