import { FunctionComponent } from "react";

import { Table } from "@pensiel/supports/v1";

const IndexProduct: FunctionComponent = () => (
  <div className="flex justify-center bg-red-100">
    <Table.Container id="index-product-table">
      <Table.Header id="index-product-table__header">
        <Table.Cell id="index-product-table__header-cell-1">
          Header 1
        </Table.Cell>
        <Table.Cell id="index-product-table__header-cell-2">
          Header 2
        </Table.Cell>
        <Table.Cell id="index-product-table__header-cell-3">
          Header 3
        </Table.Cell>
      </Table.Header>
      <Table.Body id="index-product-table__body">
        <Table.Cell id="index-product-table__body-row-1-cell-1">
          Row 1 Cell 1
        </Table.Cell>
        <Table.Cell id="index-product-table__body-row-1-cell-2">
          Row 1 Cell 2
        </Table.Cell>
        <Table.Cell id="index-product-table__body-row-1-cell-3">
          Row 1 Cell 3
        </Table.Cell>
      </Table.Body>
      <Table.Body id="index-product-table__body">
        <Table.Cell id="index-product-table__body-row-1-cell-1">
          Row 1 Cell 1
        </Table.Cell>
        <Table.Cell id="index-product-table__body-row-1-cell-2">
          Row 1 Cell 2
        </Table.Cell>
        <Table.Cell id="index-product-table__body-row-1-cell-3">
          Row 1 Cell 3
        </Table.Cell>
      </Table.Body>
    </Table.Container>
  </div>
);

export default IndexProduct;
