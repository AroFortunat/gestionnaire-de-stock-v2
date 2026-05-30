'use client';

import { useState } from 'react';
import { useProducts, useDeleteProduct, useAddProduct } from '@/lib/hooks';
import { Product } from '@/lib/mockData';
import { Plus, Trash2, Edit2, Search } from 'lucide-react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Spin } from 'antd';
import type { ColumnType } from 'antd/es/table';

export default function ProductsList() {
  const { data: products = [], isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();
  const addProduct = useAddProduct();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const handleAddProduct = async (values: any) => {
    await addProduct.mutateAsync({
      name: values.name,
      sku: values.sku,
      category: values.category,
      quantity: values.quantity,
      reorderLevel: values.reorderLevel,
      price: values.price,
      lastRestocked: new Date().toISOString().split('T')[0],
      status: values.quantity === 0 ? 'out-of-stock' : values.quantity <= values.reorderLevel ? 'low-stock' : 'in-stock',
    });
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Supprimer le produit',
      content: 'Êtes-vous sûr de vouloir supprimer ce produit ?',
      okText: 'Supprimer',
      cancelText: 'Annuler',
      okButtonProps: { danger: true },
      onOk() {
        deleteProduct.mutate(id);
      },
    });
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchText.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchText.toLowerCase())
  );

  const getStatusBadge = (status: Product['status']) => {
    const statusConfig = {
      'in-stock': { label: 'En stock', color: 'var(--success)' },
      'low-stock': { label: 'Stock faible', color: 'var(--warning)' },
      'out-of-stock': { label: 'Rupture', color: 'var(--error)' },
    };
    const config = statusConfig[status];
    return (
      <span
        className="px-3 py-1 rounded-full text-xs font-semibold text-white"
        style={{ backgroundColor: config.color }}
      >
        {config.label}
      </span>
    );
  };

  const columns: ColumnType<Product>[] = [
    {
      title: 'Nom',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      width: 120,
    },
    {
      title: 'Catégorie',
      dataIndex: 'category',
      key: 'category',
      width: 130,
    },
    {
      title: 'Quantité',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
    },
    {
      title: 'Prix',
      dataIndex: 'price',
      key: 'price',
      width: 100,
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Statut',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: getStatusBadge,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      render: (_, record) => (
        <div className="flex gap-2">
          <Button
            type="text"
            size="small"
            icon={<Edit2 size={16} />}
            onClick={() => {
              form.setFieldsValue(record);
            }}
          />
          <Button
            type="text"
            danger
            size="small"
            icon={<Trash2 size={16} />}
            onClick={() => handleDelete(record.id)}
            loading={deleteProduct.isPending}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex-1 mr-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 opacity-50" size={20} />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border"
              style={{ borderColor: 'var(--border)' }}
            />
          </div>
        </div>
        <Button
          type="primary"
          icon={<Plus size={20} />}
          onClick={() => setIsModalOpen(true)}
          style={{ backgroundColor: 'var(--primary)' }}
        >
          Ajouter produit
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spin />
        </div>
      ) : (
        <div
          className="rounded-lg border overflow-hidden"
          style={{ borderColor: 'var(--border)' }}
        >
          <Table
            columns={columns}
            dataSource={filteredProducts}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            loading={isLoading}
            scroll={{ x: 1000 }}
          />
        </div>
      )}

      <Modal
        title="Ajouter un nouveau produit"
        open={isModalOpen}
        onOk={() => form.submit()}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
        }}
        okText="Ajouter"
        cancelText="Annuler"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddProduct}
        >
          <Form.Item
            label="Nom du produit"
            name="name"
            rules={[{ required: true, message: 'Veuillez entrer le nom' }]}
          >
            <Input placeholder="Nom du produit" />
          </Form.Item>
          <Form.Item
            label="SKU"
            name="sku"
            rules={[{ required: true, message: 'Veuillez entrer le SKU' }]}
          >
            <Input placeholder="SKU" />
          </Form.Item>
          <Form.Item
            label="Catégorie"
            name="category"
            rules={[{ required: true, message: 'Veuillez sélectionner une catégorie' }]}
          >
            <Select placeholder="Sélectionner une catégorie">
              <Select.Option value="Électronique">Électronique</Select.Option>
              <Select.Option value="Accessoires">Accessoires</Select.Option>
              <Select.Option value="Affichage">Affichage</Select.Option>
              <Select.Option value="Câbles">Câbles</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="Quantité"
            name="quantity"
            rules={[{ required: true, message: 'Veuillez entrer la quantité' }]}
          >
            <InputNumber min={0} />
          </Form.Item>
          <Form.Item
            label="Seuil de réappro"
            name="reorderLevel"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} />
          </Form.Item>
          <Form.Item
            label="Prix"
            name="price"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} prefix="$" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
