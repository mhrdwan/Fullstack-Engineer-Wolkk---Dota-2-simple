import { useState } from "react";
import { Modal, Form, Input, Button, message } from "antd";
import useDraftPlanStore from "../../store/draftPlanStore";

const FormBuatDraftPlan = ({ terbuka, onTutup, onBerhasil }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { buatDraftPlan } = useDraftPlanStore();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const plan = await buatDraftPlan(values);
      message.success("Draft plan berhasil dibuat");
      form.resetFields();
      onTutup();
      if (onBerhasil) {
        onBerhasil(plan);
      }
    } catch (error) {
      message.error("Gagal membuat draft plan");
    } finally {
      setLoading(false);
    }
  };

  const handleBatal = () => {
    form.resetFields();
    onTutup();
  };

  return (
    <Modal
      title="Buat Draft Plan Baru"
      open={terbuka}
      onCancel={handleBatal}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          label="Nama"
          name="name"
          rules={[{ required: true, message: "Nama wajib diisi" }]}
        >
          <Input placeholder="Masukkan nama draft plan" />
        </Form.Item>

        <Form.Item label="Deskripsi" name="description">
          <Input.TextArea
            rows={4}
            placeholder="Masukkan deskripsi (opsional)"
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Buat Draft Plan
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default FormBuatDraftPlan;
