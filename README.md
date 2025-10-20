# Portal do Professor - Gerenciamento de Turmas e Atividades

Este é um sistema web e mobile-first, desenvolvido para que professores possam gerenciar suas turmas e as atividades associadas a cada uma.

O projeto foi construído como um Single Page Application (SPA) utilizando React, com componentes funcionais e hooks para gerenciamento de estado e ciclo de vida, e estilizado com Tailwind CSS para uma interface moderna e responsiva.

## 🚀 Tecnologias Utilizadas

| Categoria | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Frontend** | **React (SPA)** | Biblioteca JavaScript para construção da interface de usuário. |
| **Linguagem** | **TypeScript** | Superset do JavaScript que adiciona tipagem estática, garantindo maior segurança e robustez ao código. |
| **Ícones** | **Lucide React** | Biblioteca de ícones simples e consistentes para elementos da interface. |
| **API** | **Fetch API** | Usado para comunicação com o backend RESTful (simulado em `http://localhost:3001`). |

---

## 🖼️ Telas da Aplicação

O layout foi desenvolvido com uma abordagem **Mobile-First**, garantindo que a usabilidade e a estética sejam mantidas em telas de todos os tamanhos.

### 1. Login

Tela inicial para autenticação do professor.

![Screenshot da tela de Login](login.png)

### 2. Dashboard (Minhas Turmas)

Após o login, o professor visualiza a lista de suas turmas, podendo adicionar, editar, excluir ou navegar para a lista de atividades.

**Aspecto Mobile-First:** A lista de ações (Ver Atividades, Editar, Excluir) se adapta bem ao espaço limitado.

![Screenshot da tela de Dashboard com as turmas](dashboard.png)

### 3. Gerenciamento de Atividades

Ao selecionar uma turma, o professor é levado a esta tela para gerenciar as atividades da turma específica, podendo criar, editar e excluir.

**Aspecto Mobile-First:** O botão "Voltar" e o título da turma são dispostos de forma clara, e a descrição da atividade permite quebra de linha em telas pequenas.

![Screenshot da tela de Gerenciamento de Atividades](ativ.png)