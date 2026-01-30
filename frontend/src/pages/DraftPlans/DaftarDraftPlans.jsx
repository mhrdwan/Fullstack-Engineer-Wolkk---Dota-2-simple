import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  Button,
  Space,
  message,
  Modal,
  Card,
  Input,
  Row,
  Col,
  Typography,
  Tooltip,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import useDraftPlanStore from "../../store/draftPlanStore";
import FormBuatDraftPlan from "../../components/DraftPlan/FormBuatDraftPlan";

const { Title } = Typography;

const DaftarDraftPlans = () => {
  const navigate = useNavigate();
  const { daftarPlans, loading, muatDaftarPlans, hapusDraftPlan } =
    useDraftPlanStore();
  const [modalTerbuka, setModalTerbuka] = useState(false);
  const [kataPencarian, setKataPencarian] = useState("");

  useEffect(() => {
    muatDaftarPlans(kataPencarian);
  }, [muatDaftarPlans, kataPencarian]);

  const handleCari = (nilai) => {
    setKataPencarian(nilai);
  };

  const konfirmasiHapus = (plan) => {
    Modal.confirm({
      title: "Konfirmasi Hapus",
      content: `Apakah Anda yakin ingin menghapus draft plan "${plan.name}"?`,
      okText: "Hapus",
      okType: "danger",
      cancelText: "Batal",
      onOk: async () => {
        try {
          await hapusDraftPlan(plan.id);
          message.success("Draft plan berhasil dihapus");
        } catch (error) {
          message.error("Gagal menghapus draft plan");
        }
      },
    });
  };

  const handleBerhasilBuat = (plan) => {
    navigate(`/draft-plans/${plan.id}`);
  };

  const kolom = [
    {
      title: "Nama",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      fixed: "left",
    },
    {
      title: "Deskripsi",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
      responsive: ["md"],
    },
    {
      title: "Dibuat Pada",
      dataIndex: "created_at",
      key: "created_at",
      width: 150,
      render: (tanggal) => new Date(tanggal).toLocaleDateString("id-ID"),
      sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
      responsive: ["sm"],
    },
    {
      title: "Aksi",
      key: "aksi",
      width: 120,
      fixed: "right",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Detail">
            <Button
              type="primary"
              icon={<EyeOutlined />}
              size="small"
              onClick={() => navigate(`/draft-plans/${record.id}`)}
              shape="circle"
            />
          </Tooltip>
          <Tooltip title="Hapus">
            <Button
              danger
              icon={<DeleteOutlined />}
              size="small"
              onClick={() => konfirmasiHapus(record)}
              shape="circle"
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        paddingLeft: "32px",
        paddingRight: "32px",
        boxSizing: "border-box",
      }}
    >
      <Card bordered={false} className="shadow-sm">
        <Row
          gutter={[16, 16]}
          justify="space-between"
          //   align="middle"
          style={{ marginBottom: 24 }}
        >
          <Col xs={24} sm={10}>
            <Title level={4} style={{ margin: 0 }}>
              Daftar Draft Plans Dota 2
            </Title>
          </Col>
          <Col xs={24} sm={14}>
            <Space wrap style={{ width: "100%", justifyContent: "flex-end" }}>
              <Input
                placeholder="Cari draft plan..."
                prefix={<SearchOutlined />}
                allowClear
                onChange={(e) => handleCari(e.target.value)}
                style={{ width: 200 }}
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setModalTerbuka(true)}
              >
                Buat Baru
              </Button>
            </Space>
          </Col>
        </Row>

        <Table
          columns={kolom}
          dataSource={daftarPlans}
          loading={loading}
          rowKey="id"
          scroll={{ x: 800 }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total}`,
            position: ["bottomRight"],
          }}
        />
      </Card>

      <FormBuatDraftPlan
        terbuka={modalTerbuka}
        onTutup={() => setModalTerbuka(false)}
        onBerhasil={handleBerhasilBuat}
      />
    </div>
  );
};

export default DaftarDraftPlans;
