import {
  Container,
  Section,
  Stack,
  Grid,
  Flex,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
} from "@/components";
import { PageTitle, PageSubtitle, StatValue } from "./page.styles";

const stats = [
  { label: "Total balance", value: "R$ 482.350", hint: "Across all accounts" },
  { label: "Deposits", value: "R$ 1.204.900", hint: "Last 30 days" },
  { label: "Withdrawals", value: "R$ 722.550", hint: "Last 30 days" },
];

export default function Home() {
  return (
    <Container>
      <Section>
        <Stack $gap="xl">
          <Stack $gap="sm">
            <PageTitle>Financial Dashboard</PageTitle>
            <PageSubtitle>
              A scalable styled-components foundation — themed tokens, a global
              reset, and reusable primitives ready for the transactions UI.
            </PageSubtitle>
          </Stack>

          <Grid $minColumnWidth="220px" $gap="lg">
            {stats.map((stat) => (
              <Card key={stat.label} $elevation="md">
                <CardHeader>
                  <CardTitle>{stat.label}</CardTitle>
                  <CardDescription>{stat.hint}</CardDescription>
                </CardHeader>
                <StatValue>{stat.value}</StatValue>
              </Card>
            ))}
          </Grid>

          <Flex $gap="md" $wrap="wrap">
            <Button variant="primary">View transactions</Button>
            <Button variant="secondary">Export report</Button>
            <Button variant="ghost">Settings</Button>
          </Flex>
        </Stack>
      </Section>
    </Container>
  );
}
