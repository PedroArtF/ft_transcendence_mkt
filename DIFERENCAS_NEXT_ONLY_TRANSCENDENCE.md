# Diferenças Detalhadas entre Next-Only e Transcendence

## 1. Visão Geral

- **Next-Only**: Plataforma SaaS multi-tenant para campanhas de e-mail, geração de leads, segmentação de contatos, dashboards e controle de acesso por RBAC. Possui documentação funcional extensa, arquitetura modular e foco em operações de marketing.
- **Transcendence**: Derivado do Next-Only, com foco em administração multi-tenant, autenticação, gestão de usuários e tenants, controle de acesso por RBAC, e um front-end mais robusto. Integra NextAuth e aprimora fluxos administrativos.

## 2. Estrutura e Modularidade

### Next-Only
- Módulos bem definidos: marketing (mkt), tracking (mtrk), leads, operação (ops), auditoria (audit), analytics.
- Documentação funcional detalhada em `context/`, explicando cada módulo, tabelas e fluxos.
- APIs para login, seleção de tenant, sessão, contatos, campanhas.
- Lógica de negócio modularizada em `src/services/`.
- Repositórios para acesso ao banco via Prisma.
- Utiliza JWT para autenticação.

### Transcendence
- Estrutura voltada para administração: endpoints para registro, login, recuperação de senha, gestão de usuários e tenants.
- Integração com NextAuth para autenticação.
- Validação de permissões e papéis (RBAC) em endpoints administrativos.
- APIs para administração de usuários, tenants, autenticação e recuperação de senha.
- Lógica de negócio e repositórios adaptados para fluxos administrativos.
- Front-end mais robusto, com componentes e páginas aprimoradas.

## 3. Fluxos Principais

### Next-Only
1. **Login**: Usuário faz login e recebe token JWT.
2. **Seleção de Tenant**: Usuário seleciona a empresa (tenant) ativa, recebe novo token JWT com contexto.
3. **Sessão**: Endpoints retornam contexto do usuário (tenant, permissões, papéis).
4. **Contatos e Campanhas**: Usuário pode listar/criar contatos, segmentar audiências, criar campanhas, acompanhar métricas.
5. **Leads**: Captura de leads via landing pages e formulários dinâmicos.
6. **Operação de Envio**: Governança de provedores, remetentes e regras de bloqueio.
7. **Auditoria e Analytics**: Registro de ações administrativas e métricas agregadas para dashboards.

### Transcendence
1. **Registro/Login**: Usuário pode se registrar, fazer login, recuperar e redefinir senha (NextAuth + serviços próprios).
2. **Seleção de Tenant**: Usuário lista e seleciona tenants, valida acesso e permissões.
3. **Administração de Usuários**: Endpoints para adicionar, listar, atribuir papéis (Admin/User) a usuários no tenant.
4. **Controle de Acesso**: Validação de permissões e papéis em cada endpoint administrativo.
5. **Fluxo Administrativo**: Foco em gestão de usuários, tenants e permissões, menos em operações de marketing.
6. **Front-End**: Interface mais rica, com componentes modernos e páginas aprimoradas para administração.

## 4. Tecnologias

- **Next-Only**: Next.js, Prisma, JWT, Tailwind, SQL Server.
- **Transcendence**: Next.js, Prisma, NextAuth, Tailwind, MSSQL, front-end aprimorado.

## 5. Documentação

- **Next-Only**: Documentação funcional detalhada em `context/`, explicando cada módulo, tabelas, fluxos e objetivos.
- **Transcendence**: Documentação mais genérica, focada em Next.js e fluxos administrativos.

## 6. Resumo das Mudanças

- Transcendence é uma evolução do Next-Only, focando em administração multi-tenant, autenticação robusta, gestão de usuários e tenants, e interface aprimorada.
- Fluxos de marketing, campanhas e leads foram reduzidos ou adaptados para priorizar gestão administrativa.
- Validação de permissões e papéis foi aprimorada, com NextAuth e endpoints administrativos.
- O front-end foi modernizado, tornando a experiência de administração mais rica e intuitiva.

---

Este documento detalha as diferenças e mudanças entre Next-Only e Transcendence, servindo como referência para adaptação e evolução do projeto. Use-o para orientar o ChatGPT sobre o contexto e as alterações realizadas, facilitando o desenvolvimento e aprimoramento do Transcendence.