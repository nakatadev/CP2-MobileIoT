
## Integrantes do Grupo

| Nome completo | RM |
| --- | --- |
| Rodrigo Hydeik Mendes Nakata | 556417 |
| Gabriel Henrique padula | 554907|
| Arthur Ferreira | 555506 |


# FIAP Cantina

Aplicativo mobile que resolve o problema de **filas e demora na cantina da FIAP**, permitindo que o aluno consulte o cardápio, faça pedidos e pagamento de forma antecipada e retire o lanche pelo código gerado.

Checkpoint 2 — Mobile Development & IoT**
Engenharia de Software — 3º Ano — Prof. Hercules Ramos

---

## Sobre o Projeto

### Problema
Durante os intervalos das aulas, a cantina da FIAP enfrenta filas longas e tempo limitado. Muitos alunos perdem tempo (e às vezes a próxima aula) tentando comprar um lanche.

### Operação da FIAP escolhida
**Cantina** — escolhida por ser uma operação cotidiana, de alto volume e com problema bem definido (fila), o que torna o impacto do app facilmente perceptível.


### Funcionalidades implementadas
- Cadastro e login com validação de campos (e-mail, senha mínima, confirmação, etc.)
- Sessão persistida — o app lembra do usuário logado mesmo depois de fechado
- Logout com limpeza de sessão
- Cardápio com **busca em tempo real** e filtro por categoria
- Carrinho com adicionar / remover / alterar quantidade
- Finalização de pedido com escolha da forma de pagamento (Pix / Crédito / Débito)
- Geração de código de retirada para cada pedido
- Histórico de pedidos com cancelamento
- Tela de perfil com estatísticas (gasto total, pedidos realizados)
- **Dark mode** alternado pelo usuário
- Loading states, mensagens de sucesso/erro (toast animado), estados vazios
- Identidade visual baseada na FIAP (vermelho/rosa)
---

## Como Rodar o Projeto

### Pré-requisitos
- **Node.js** ≥ 20.x
- **npm** (vem com o Node)
- **Expo Go** instalado no celular (Android ou iOS) **OU** emulador Android Studio / iOS Simulator
- Expo SDK **54**

### Passo a passo
```bash
# 1. Clone o repositório
git clone https://github.com/<seu-usuario>/fiap-mdi-cp2-cantina-app
cd fiap-mdi-cp2-cantina-app

# 2. Instale as dependências
npm install

# 3. Inicie o servidor Expo
npm start
```

Em seguida, abra o **Expo Go** no celular e escaneie o QR Code, **ou** pressione `a` no terminal para abrir no emulador Android.



## Diferencial Implementado: Modo Escuro / Tema Dinâmico

### Justificativa
A cantina é usada o dia inteiro, inclusive à noite. Um tema escuro reduz cansaço visual e economiza bateria em telas OLED — agregando conforto real à UX.

### Implementação
- **ThemeContext** mantém modo (`light`/`dark`) e paleta de cores correspondente
- **Persistido em AsyncStorage** — app lembra escolha entre sessões
- **Inicial = sistema** (`Appearance.getColorScheme()`)
- **Alternância via Switch** na tela de Perfil
- **Sem cores hard-coded** — todo componente consome `useTheme()` e renderiza via `colors`
- **StatusBar reage** ao tema (light/dark style)

### Diferenciais adicionais
1. **Animated API** — toast com fade + translate; shake no login com erro
2. **Busca e filtro em tempo real** — FlatList do cardápio filtrada por texto + chips de categoria
3. **Expo SecureStore** — sessão do usuário em armazenamento criptografado nativo

---

##  Próximos Passos

-  **Notificações Push (Expo Notifications)** — avisar quando o pedido estiver pronto para retirada.
-  **Status em tempo real** — integrar com backend para atualizar `preparando → pronto` automaticamente.
-  **Pagamento real via Pix** — integração com gateway (ex: Mercado Pago).
-  **Foto de perfil (Expo ImagePicker)** — upload de avatar do aluno.
-  **Avaliação de pedidos** — feedback dos itens consumidos.
-  **API REST** — substituir AsyncStorage por backend Node/Express com banco de dados.



