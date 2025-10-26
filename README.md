# 🏎️ Lamborghini Cars App

Aplicativo mobile desenvolvido com **React Native**, **Expo** e **TypeScript**, que exibe os modelos de carros da Lamborghini e permite simular uma compra.
Os dados são consumidos de uma **API fake** hospedada no GitHub, e o app utiliza **Context API** para compartilhamento de informações entre telas.

---

## 💻 Sobre o Projeto

O **Lamborghini Cars App** é um projeto de portfólio criado para simular um aplicativo de vendas de carros da marca **Lamborghini**.
Na tela inicial, o usuário pode visualizar o nome e a imagem do carro, navegar entre os modelos disponíveis e acessar a tela de compra, onde é exibida uma mensagem de confirmação com os dados do veículo selecionado.

---

## 🚘 Funcionalidades

* Exibição do **logo da Lamborghini** e informações do carro atual (nome e imagem);
* **Botões de navegação** para avançar ou retroceder entre os modelos de carros;
* Exibição do **preço do carro** atual;
* **Botão “Comprar”** que redireciona o usuário para a tela de compra;
* Tela de **confirmação de compra**, mostrando:

  * Mensagem de parabéns 🥳
  * Nome do carro
  * Imagem do carro
  * Preço do carro escolhido

---

## 🌐 API Utilizada

As informações são consumidas da API fake disponibilizada pela DIO:

```
https://digitalinnovationone.github.io/fake-data-api-lamborghini/api/lamborghini.json
```

---

## ⚙️ Tecnologias Utilizadas

* ⚛️ **React Native**
* 🧩 **Expo**
* 🧠 **TypeScript**
* 📦 **Axios** — para consumo da API
* 🧭 **React Navigation (stack & native)**
* 🎨 **expo/vector-icons**
* 🧱 **react-native-screens**
* 🌍 **Context API** — para compartilhamento de dados entre as telas

---

## 🧭 Navegação entre Telas

A navegação é feita utilizando o **React Navigation Stack**, com duas rotas principais:

* **HomeScreen** → Exibe os carros e permite navegar entre eles;
* **PurchaseScreen** → Exibe os detalhes e mensagem de compra do carro selecionado.

A **Context API** é usada para transferir o carro selecionado da `HomeScreen` para a `BuyScreen`.

---

## 🚀 Como Executar o Projeto

### 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

* [Node.js](https://nodejs.org/)
* [Expo CLI](https://docs.expo.dev/)
* [Git](https://git-scm.com/)

### 🧰 Passos para execução

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/lamborghini-cars-app.git

# Acesse a pasta do projeto
cd lamborghini-cars-app

# Instale as dependências
npm install
# ou
yarn install

# Execute o projeto
npx expo start
```

---

## 📱 Demonstração

![Tela Home](assets/tela1.jpeg)
![Tela Buy](assets/tela2.jpeg)

---

## 🧑‍💻 Autor

**João Dev**
[💼 LinkedIn](https://www.linkedin.com/in/joaosouza-dev/) | [🐙 GitHub](https://github.com/Dev-JoaoSouza)

---

## 🏁 Conclusão

Este projeto demonstra o consumo de uma API REST utilizando **Axios**, o uso de **React Navigation** para navegação entre telas e o **Context API** para gerenciamento de estado global em um app **React Native** com **Expo** e **TypeScript**.

