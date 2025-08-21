import type { SearchParams } from "@/services/service.types";
import { Input, Select, Space } from "antd";
import { useState } from "react";

type Props = {
  filters: SearchParams;
  options: {
    label: string;
    value: string;
  }[];
  setFilters: (filters: SearchParams) => void;
};
export const SearchInput = ({ filters, options, setFilters }: Props) => {
  const [value, setValue] = useState(() => options[0].value);

  const onChangeSearchSelect = (newValue: string) => {
    setFilters({
      [value]: "",
    });
    setValue(newValue);
  };
  return (
    <Space.Compact>
      <Select
        style={{ width: 150 }}
        value={value}
        onChange={(newValue) => onChangeSearchSelect(newValue)}
        defaultValue={"name"}
        options={options}
      />
      <Input.Search
        style={{ width: 500 }}
        allowClear
        value={filters[value as keyof typeof filters] as string}
        placeholder="Поиск по имени"
        onSearch={(searchValue) => {
          setFilters({
            [value]: searchValue,
          });
        }}
      />
    </Space.Compact>
  );
};
