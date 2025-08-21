import { useFilters } from "@/hooks/useFilter";
import {
  useDeleteContact,
  useGetAllContact,
} from "@/services/contact/contact.api";
import type { Contact } from "@/services/contact/contact.types";
import { EditOutlined } from "@ant-design/icons";
import { useNavigate } from "@tanstack/react-router";
import { Button, Flex, Popconfirm, Select, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import Table from "antd/es/table";
import { SearchInput } from "../ui/SearchInput";

export const ContactTable = () => {
  const { mutate: deleteContact } = useDeleteContact();
  const { filters, setFilters, resetFilters } =
    useFilters("/_layout/contacts/");
  const navigate = useNavigate();
  const { data, isLoading } = useGetAllContact({
    ...filters,
    limit: filters.limit ?? 10,
    page: filters.page ?? 1,
  });
  const columns: ColumnsType<Contact> = [
    {
      title: "Имя",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Телефон",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "Почта",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Адрес",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Статус",
      dataIndex: "status",
      render: (_, record) => (
        <>
          {record.status ? (
            <Tag color="green">Онлайн</Tag>
          ) : (
            <Tag color="red">Офлайн</Tag>
          )}
        </>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => (
        <>
          <Button
            onClick={() =>
              navigate({
                to: "/contacts/edit/$id",
                params: { id: String(record.id) },
              })
            }
            icon={<EditOutlined />}
          />
        </>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => (
        <Popconfirm
          title="Удалить контакт?"
          okText="Да"
          cancelText="Нет"
          onConfirm={() => deleteContact(record.id)}
        >
          <Button danger>Удалить</Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <>
      <Flex justify="space-between" gap={50}>
        <Button
          onClick={() => navigate({ to: "/contacts/add" })}
          style={{ marginBottom: 20 }}
        >
          Добавить контакт
        </Button>
        <SearchInput
          setFilters={setFilters}
          filters={filters}
          options={[
            {
              label: "Имя",
              value: "name",
            },
            {
              label: "Телефон",
              value: "phoneNumber",
            },
            {
              label: "Почта",
              value: "email",
            },
            {
              label: "Адрес",
              value: "address",
            },
          ]}
        />

        <Select
          allowClear
          style={{ width: 200 }}
          placeholder="Фильтр по статусу"
          value={filters.status}
          onChange={(value) => setFilters({ status: value })}
          options={[
            {
              label: "Все",
              value: "",
            },
            {
              label: "Онлайн",
              value: true,
            },
            {
              label: "Офлайн",
              value: false,
            },
          ]}
        />
        <Button danger onClick={resetFilters}>
          Сбросить фильтры
        </Button>
      </Flex>

      <Table
        pagination={{
          current: Number(filters.page ?? 1),
          total: data?.meta.total_items ?? 0,
          pageSize: Number(filters.limit ?? 10),
          onChange: (page) => {
            setFilters({
              page: page,
            });
          },
        }}
        loading={isLoading}
        columns={columns}
        dataSource={data?.items || []}
        bordered
        rowKey={(record) => record.id}
      />
    </>
  );
};
