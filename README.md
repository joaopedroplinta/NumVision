# 🖊️ NumVision

Aplicação **fullstack** que permite desenhar dígitos em um canvas e classificá-los usando um **modelo CNN** treinado no **MNIST**.  
O projeto inclui **frontend em React/TypeScript** e **backend em Python (FastAPI/Flask)**.

![NumVision](./img/numvision.png)

## Seções
- [📂 Estrutura do Repositório](#-estrutura-do-repositório)
- [⚙️ Pré-requisitos](#-pré-requisitos)
- [🔧 Tecnologias e Ferramentas](#-tecnologias-e-ferramentas)
- [🚀 Executando Localmente](#-executando-localmente)
- [🖌️ Fluxo de Uso](#-fluxo-de-uso)

## 📂 Estrutura do Repositório

    ```
    numvision/
    ├── backend/
    │ ├── main.py # API de predição (FastAPI/Flask)
    │ └── models/ # Modelos treinados Keras/TensorFlow
    │   └── mnist_cnn_final.keras
    │
    ├── frontend/
    │ └── src/ # Código React + TypeScript (Canvas componentes de predição)
    │
    ├── README.md
    └── .gitignore
    ```

## ⚙️ Pré-requisitos
- **Python 3.13+**
- **Node.js 24+** e **npm ou yarn**  
- (Opcional) GPU com suporte a CUDA para acelerar o treinamento/predição no TensorFlow

## 🔧 Tecnologias e Ferramentas
- **Backend**: FastAPI ou Flask, TensorFlow/Keras
- **Frontend**: React, TypeScript, Vite

## 🚀 Executando Localmente

### 1️⃣ Backend
1. Abra um terminal na pasta `backend/`:
   ```bash
    cd backend
   ```

2. Crie e ative um ambiente virtual:
   ```bash
    python -m venv .venv
    source venv/bin/activate  # Linux/Mac
    .venv\Scripts\activate     # Windows
    ```

3. Instale as dependências:
    ```bash
     pip install -r requirements.txt
    ```

4. Inicie a API:
    ```bash
     uvicorn main:app --reload  # FastAPI
    ```

### 2️⃣ Frontend
1. Abra um terminal na pasta `frontend/`:
   ```bash
    cd frontend
   ```

2. Instale as dependências:
   ```bash
    npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
    npm run dev
   ```

4. Acesse a aplicação no navegador:
   ```
    http://localhost:3000
   ```

## 🖌️ Fluxo de Uso
1. Desenhe um dígito no canvas.
2. O frontend pré-processa a imagem (redimensionamento, normalização e conversão para base64).
3. A imagem é enviada para o backend via API.
4. O backend carrega o modelo CNN e realiza a predição.
5. O resultado da predição é retornado ao frontend e exibido ao usuário.

## 🤝 Contribuição
Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 🧾 Licença
Este projeto está licenciado sob a Licença MIT. Veja o arquivo [LICENSE](/LICENSE) para mais detalhes.