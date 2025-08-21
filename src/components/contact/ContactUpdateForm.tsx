import { useGetByIdContact } from "@/services/contact/contact.api";
import { ContactService } from "@/services/contact/contact.service";
import type { ContactForm as ContactFormType } from "@/services/contact/contact.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Button, Checkbox, Form, Input } from "antd";
import { useEffect } from "react";

type Props = {
  id: string;
};

export const UpdateForm = ({ id }: Props) => {
  const { data, isLoading } = useGetByIdContact(id);
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: ContactService.update,
    onSuccess: () => {
      form.resetFields();
      console.log("success Object created");
      queryClient.refetchQueries({
        queryKey: ["contact"],
      });
      navigate({
        to: "/contacts",
      });
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const onFinish = (values: ContactFormType) => {
    mutate({
      id: Number(id),
      phoneNumber: values.phoneNumber,
      name: values.name,
      email: values.email,
      address: values.address,
      status: values.status,
    });
  };

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        phoneNumber: data.phoneNumber,
        name: data.name,
        email: data.email,
        address: data.address,
        status: data.status,
      });
    }
  }, [id, data]);

  return (
    <Form
      disabled={isLoading}
      form={form}
      layout="vertical"
      onFinish={onFinish}
    >
      <Form.Item
        name="name"
        label="Имя"
        rules={[
          { min: 1, message: "Минимум 1 символ" },
          { max: 50, message: "Максимум 50 символов" },
          {
            required: true,
            message: "Обязательное поле",
          },
        ]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name={"phoneNumber"}
        label="Телефон"
        rules={[
          { min: 1, message: "Минимум 1 символ" },
          { max: 50, message: "Максимум 50 символов" },
          {
            required: true,
            message: "Обязательное поле",
          },
        ]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name={"email"}
        label="email"
        rules={[
          { min: 1, message: "Минимум 1 символ" },
          { max: 50, message: "Максимум 50 символов" },
          {
            required: true,
            message: "Обязательное поле",
          },
        ]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name={"address"}
        label="Адрес"
        rules={[
          { min: 1, message: "Минимум 1 символ" },
          { max: 50, message: "Максимум 50 символов" },
          {
            required: true,
            message: "Обязательное поле",
          },
        ]}
      >
        <Input />
      </Form.Item>
      <Form.Item valuePropName="checked" name={"status"} label="Статус">
        <Checkbox />
      </Form.Item>
      <Form.Item label={null}>
        <Button loading={isPending} block type="primary" htmlType="submit">
          Сохранить
        </Button>
      </Form.Item>
    </Form>
  );
};
