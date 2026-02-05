import { Aside } from "./components/Aside";
import Card from "./components/Card";
import { Container } from "./components/Container";
import { Main } from "./components/Main";
import { SearchInput } from "./components/SearchInput";
import { Typographe } from "./components/Typographe";
import { DailyBudget } from "./components/DayleBudget";
import { SavingsStatus } from "./components/SavingsStatus";
import { Accounts } from "./components/Accounts";
import { Transactions } from "./components/Transactions";

function App() {
  return (
    <div className="bg-neutral-background min-h-screen">
      <Container>
        <Aside />
        <Main>
          <SearchInput name="q" />
          <div>
            <Typographe variant="h1">Olá, Guilherme</Typographe>
            <Typographe variant="body">Bem-vindo ao seu painel</Typographe>
          </div>
          <section className="grid grid-cols-2 items-stretch gap-6">
            <Card>
              <Card.Header>Orçamento Díario Disponível</Card.Header>
              <Card.Body>
                <DailyBudget value={500}></DailyBudget>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Progresso da meta Financeira</Card.Header>
              <Card.Body>
                <SavingsStatus />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Movimentação Financeira</Card.Header>
              <Card.Body>
                <Transactions />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>Minhas Contas</Card.Header>
              <Card.Body>
                <Accounts />
              </Card.Body>
            </Card>
          </section>
        </Main>
      </Container>
    </div>
  );
}

export default App;
