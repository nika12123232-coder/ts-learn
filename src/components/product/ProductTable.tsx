import {
  useGetAllProduct,
  useDeleteProduct,
} from "@/services/product/product.api";
import type { Product } from "@/services/product/product.types";
import { Button, Popconfirm, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { SearchInput } from "../ui/SearchInput";
import { useFilters } from "@/hooks/useFilter";

export const ProductTable = () => {
  const { mutate: deleteProduct } = useDeleteProduct();
  const { filters, setFilters } = useFilters("/_layout/product");
  const { data, isLoading } = useGetAllProduct({
    ...filters,
    limit: filters.limit ?? 10,
    page: filters.page ?? 1,
  });
  const columns: ColumnsType<Product> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Название",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => (
        <Popconfirm
          title="Удалить продукт?"
          okText="Да"
          cancelText="Нет"
          onConfirm={() => deleteProduct(record.id)}
        >
          <Button danger>Удалить</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <>
      <SearchInput
        setFilters={setFilters}
        filters={filters}
        options={[
          {
            label: "Id",
            value: "id",
          },
          {
            label: "Имя",
            value: "name",
          },
          {
            label: "Дата",
            value: "date",
          },
        ]}
      />
      <Table
        loading={isLoading}
        pagination={{
          current: Number(filters.page ?? 1),
          total: data?.meta.total_items ?? 1,
          pageSize: Number(filters.limit ?? 10),
          onChange: (page) => {
            setFilters({
              page: page,
            });
          },
        }}
        columns={columns}
        dataSource={data?.items || []}
        rowKey={(record) => record.id}
        bordered
      />
    </>
  );
};
