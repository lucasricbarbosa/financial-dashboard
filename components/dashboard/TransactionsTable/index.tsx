"use client";

import { useMemo } from "react";

import { Inbox } from "lucide-react";

import { Pagination } from "@/components";
import {
  formatSignedAmount,
  formatTransactionDate,
  formatTransactionType,
  useTransactionsTable,
} from "@/features/transactions";

import {
  AccountCell,
  Amount,
  Card,
  Empty,
  EmptyIcon,
  EmptyText,
  EmptyTitle,
  Footer,
  HeadRow,
  Header,
  MonoCell,
  MutedCell,
  RangeLabel,
  Row,
  ScrollArea,
  Subtitle,
  Table,
  Td,
  Th,
  Title,
  TypeBadge,
} from "./styles";
import type { TransactionsTableProps } from "./types";

export type { TransactionsTableProps } from "./types";

/**
 * Column definitions — kept declarative so columns are easy to add/reorder.
 * `width` feeds the <colgroup>; with `table-layout: fixed` these are the single
 * source of truth for column sizing, so the layout is identical on every page.
 * The widths sum to the table's `min-width` and scale up proportionally.
 */
const COLUMNS: {
  key: string;
  label: string;
  width: string;
  align?: "left" | "right";
}[] = [
  { key: "date", label: "Date", width: "140px" },
  { key: "account", label: "Account", width: "190px" },
  { key: "industry", label: "Industry", width: "190px" },
  { key: "state", label: "State", width: "80px" },
  { key: "type", label: "Type", width: "120px" },
  { key: "amount", label: "Amount", width: "150px", align: "right" },
];

/**
 * The transactions table: a paginated view over the full dataset. It owns no
 * data of its own — the parsed rows arrive as a prop and `useTransactionsTable`
 * runs the source → filtered → paginated stages. Only the current page's rows
 * are rendered, so the DOM never holds all ~50k records.
 *
 * Global filters are not wired yet; when they are, they flow into the hook's
 * `filters` option and everything below recomputes (and resets to page 1)
 * automatically.
 */
export function TransactionsTable({
  transactions,
  pageSize,
}: TransactionsTableProps) {
  const {
    pageRows,
    pageIndex,
    pageCount,
    totalRows,
    rangeStart,
    rangeEnd,
    goToPage,
  } = useTransactionsTable({ source: transactions, pageSize });

  const resultLabel = useMemo(
    () => `${totalRows.toLocaleString("en-US")} matching records`,
    [totalRows],
  );

  return (
    <Card aria-label="Transactions">
      <Header>
        <Title>Transactions</Title>
        <Subtitle>{resultLabel}</Subtitle>
      </Header>

      {totalRows === 0 ? (
        <Empty>
          <EmptyIcon>
            <Inbox size={24} aria-hidden />
          </EmptyIcon>
          <EmptyTitle>No transactions found</EmptyTitle>
          <EmptyText>
            There are no records to display. When filters are applied, try
            widening the date range or removing a filter.
          </EmptyText>
        </Empty>
      ) : (
        <>
          <ScrollArea>
            <Table>
              <colgroup>
                {COLUMNS.map((column) => (
                  <col key={column.key} style={{ width: column.width }} />
                ))}
              </colgroup>
              <thead>
                <HeadRow>
                  {COLUMNS.map((column) => (
                    <Th key={column.key} $align={column.align} scope="col">
                      {column.label}
                    </Th>
                  ))}
                </HeadRow>
              </thead>
              <tbody>
                {pageRows.map((row) => (
                  <Row key={row.id}>
                    <MonoCell>{formatTransactionDate(row.date)}</MonoCell>
                    <AccountCell title={row.account}>{row.account}</AccountCell>
                    <MutedCell title={row.industry}>{row.industry}</MutedCell>
                    <MonoCell>{row.state}</MonoCell>
                    <Td>
                      <TypeBadge $type={row.type}>
                        {formatTransactionType(row.type)}
                      </TypeBadge>
                    </Td>
                    <Amount $type={row.type} $align="right">
                      {formatSignedAmount(row.amount, row.type)}
                    </Amount>
                  </Row>
                ))}
              </tbody>
            </Table>
          </ScrollArea>

          <Footer>
            <RangeLabel>
              {rangeStart.toLocaleString("en-US")}–
              {rangeEnd.toLocaleString("en-US")} of{" "}
              {totalRows.toLocaleString("en-US")}
            </RangeLabel>
            <Pagination
              page={pageIndex + 1}
              pageCount={pageCount}
              onPageChange={(page) => goToPage(page - 1)}
            />
          </Footer>
        </>
      )}
    </Card>
  );
}
