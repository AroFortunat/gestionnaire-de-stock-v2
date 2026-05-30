'use client';

import { useState } from 'react';
import { useStockMovements, useAddStockMovement, useProducts } from '@/lib/hooks';
import { ArrowUp, ArrowDown, Plus } from 'lucide-react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Spin } from 'antd';
import type { ColumnType } from 'antd/es/table';
import { StockMovement } from '@/lib/mockData';

export default function StockMovementsView() {
  const { data: movements = [], isLoading } = useStockMovements();
  const { data: products = [] } = useProducts();
  const addMovement = useAddStockMovement();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const handleAddMovement = async (values: any) => {
    await addMovement.mutateAsync({
      productId: values.productId,
      productName: products.find((p) => p.id === values.productId)?.name || '',
      type: values.type,
      quantity: values.quantity,
      reason: values.reason,
      date: new Date().toISOString().split('T')[0],
      user: 'Admin',
    });
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns: ColumnType<StockMovement>[] = [
    {
      title: 'Produit',
      dataIndex: 'productName',
      key: 'productName',
      width: 200,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type) => (
        <div className="flex items-center gap-2">
          {type === 'in' ? (
            <>
              <ArrowDown size={16} style={{ color: 'var(--success)' }} />
              <span style={{ color: 'var(--success)' }} className="font-semibold">
                Entrée
              </span>
            </>
          ) : (
            <>
              <ArrowUp size={16} style={{ color: 'var(--error)' }} />
              <span style={{ color: 'var(--error)' }} className="font-semibold">
                Sortie
              </span>
            </>
          )}
        </div>
      ),
    },
    {
      title: 'Quantité',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (quantity, record) => (
        <span
          style={{
            color: record.type === 'in' ? 'var(--success)' : 'var(--error)',
          }}
          className="font-semibold"
        >
          {record.type === 'in' ? '+' : '-'}{quantity}
        </span>
      ),
    },
    {
      title: 'Raison',
      dataIndex: 'reason',
      key: 'reason',
      width: 150,
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      width: 120,
    },
    {
      title: 'Utilisateur',
      dataIndex: 'user',
      key: 'user',
      width: 100,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button
          type="primary"
          icon={<Plus size={20} />}
          onClick={() => setIsModalOpen(true)}
          style={{ backgroundColor: 'var(--primary)' }}
        >
          Ajouter mouvement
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
            dataSource={movements}
            rowKey="id"
            pagination={{ pageSize: 15 }}
            loading={isLoading}
            scroll={{ x: 800 }}
          />
        </div>
      )}

      <Modal
        title="Ajouter un mouvement de stock"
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
          onFinish={handleAddMovement}
        >
          <Form.Item
            label="Produit"
            name="productId"
            rules={[{ required: true, message: 'Veuillez sélectionner un produit' }]}
          >
            <Select placeholder="Sélectionner un produit">
              {products.map((p) => (
                <Select.Option key={p.id} value={p.id}>
                  {p.name} (Quantité: {p.quantity})
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            label="Type de mouvement"
            name="type"
            rules={[{ required: true }]}
          >
            <Select placeholder="Sélectionner le type">
              <Select.Option value="in">Entrée</Select.Option>
              <Select.Option value="out">Sortie</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="Quantité"
            name="quantity"
            rules={[{ required: true, message: 'Veuillez entrer la quantité' }]}
          >
            <InputNumber min={1} />
          </Form.Item>
          <Form.Item
            label="Raison"
            name="reason"
            rules={[{ required: true, message: 'Veuillez entrer la raison' }]}
          >
            <Input placeholder="Raison du mouvement" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
