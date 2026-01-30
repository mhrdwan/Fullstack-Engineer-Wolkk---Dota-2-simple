import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Spin,
  Empty,
  Tag,
  List,
  Avatar,
  Divider,
  message,
} from "antd";
import {
  ArrowLeftOutlined,
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import useDraftPlanStore from "../../store/draftPlanStore";
import useHeroStore from "../../store/heroStore";
import HeroBrowser from "../../components/Hero/HeroBrowser";
import draftPlanBanService from "../../services/draftPlanBanService";
import draftPlanPreferredPickService from "../../services/draftPlanPreferredPickService";
import draftPlanService from "../../services/draftPlanService";

const { Title, Text } = Typography;

const DetailDraftPlan = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { daftarHeroes, muatDaftarHeroes } = useHeroStore();
  const [browserTerbuka, setBrowserTerbuka] = useState(false);
  const [jenisAksi, setJenisAksi] = useState("ban");
  const [banList, setBanList] = useState([]);
  const [preferredPicks, setPreferredPicks] = useState([]);
  const [loadingAksi, setLoadingAksi] = useState(false);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const muatDetailPlan = async () => {
    try {
      setLoading(true);
      const response = await draftPlanService.getDraftPlanById(id);
      setPlan(response.data);
    } catch (error) {
      message.error("Gagal memuat detail draft plan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    muatDetailPlan();
    if (daftarHeroes.length === 0) {
      muatDaftarHeroes();
    }
  }, [id, daftarHeroes.length, muatDaftarHeroes]);

  useEffect(() => {
    if (plan && daftarHeroes.length > 0) {
      if (plan.bans) {
        const bansWithHero = plan.bans.map((ban) => {
          const hero = daftarHeroes.find((h) => h.id === ban.hero_id);
          return { ...ban, hero };
        });
        setBanList(bansWithHero);
      }
      if (plan.preferredPicks) {
        const picksWithHero = plan.preferredPicks.map((pick) => {
          const hero = daftarHeroes.find((h) => h.id === pick.hero_id);
          return { ...pick, hero };
        });
        setPreferredPicks(picksWithHero);
      }
    }
  }, [plan, daftarHeroes]);

  const bukaBrowser = (jenis) => {
    setJenisAksi(jenis);
    setBrowserTerbuka(true);
  };

  const handlePilihHero = async (hero) => {
    setLoadingAksi(true);
    const loadingMsg = message.loading("Sedang memproses...", 0);
    try {
      if (jenisAksi === "ban") {
        if (banList.find((b) => b.hero_id === hero.id)) {
          loadingMsg(); // Hapus loading message
          message.warning("Hero sudah ada di Ban List");
          setLoadingAksi(false);
          return;
        }
        const response = await draftPlanBanService.tambahBan(id, {
          hero_id: hero.id,
        });
        setBanList([...banList, { ...response.data, hero }]);
        loadingMsg(); // Hapus loading message
        message.success(`${hero.localized_name} ditambahkan ke Ban List`);
      } else {
        if (preferredPicks.find((p) => p.hero_id === hero.id)) {
          loadingMsg(); // Hapus loading message
          message.warning("Hero sudah ada di Preferred Picks");
          setLoadingAksi(false);
          return;
        }
        const response =
          await draftPlanPreferredPickService.tambahPreferredPick(id, {
            hero_id: hero.id,
          });
        setPreferredPicks([...preferredPicks, { ...response.data, hero }]);
        loadingMsg(); // Hapus loading message
        message.success(
          `${hero.localized_name} ditambahkan ke Preferred Picks`,
        );
      }
      await muatDetailPlan();
    } catch (error) {
      loadingMsg(); // Hapus loading message
      message.error("Gagal menambahkan hero");
    } finally {
      setLoadingAksi(false);
    }
  };

  const hapusDariBanList = async (ban) => {
    setLoadingAksi(true);
    try {
      await draftPlanBanService.hapusBan(id, ban.id);
      setBanList(banList.filter((b) => b.id !== ban.id));
      message.success("Hero dihapus dari Ban List");
      await muatDetailPlan();
    } catch (error) {
      message.error("Gagal menghapus ban");
    } finally {
      setLoadingAksi(false);
    }
  };

  const hapusDariPreferredPicks = async (pick) => {
    setLoadingAksi(true);
    try {
      await draftPlanPreferredPickService.hapusPreferredPick(id, pick.id);
      setPreferredPicks(preferredPicks.filter((p) => p.id !== pick.id));
      message.success("Hero dihapus dari Preferred Picks");
      await muatDetailPlan();
    } catch (error) {
      message.error("Gagal menghapus preferred pick");
    } finally {
      setLoadingAksi(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "100px 0" }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!plan) {
    return (
      <div style={{ padding: 24 }}>
        <Card>
          <Empty description="Draft plan tidak ditemukan" />
          <Button type="primary" onClick={() => navigate("/draft-plans")}>
            Kembali ke Daftar
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <div>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/draft-plans")}
              style={{ marginBottom: 16 }}
            >
              Kembali
            </Button>
            <Title level={2}>{plan.name}</Title>
            {plan.description && (
              <Text type="secondary">{plan.description}</Text>
            )}
          </div>

          <Divider />

          <Row gutter={24}>
            <Col xs={24} lg={12}>
              <Card
                title="Ban List"
                extra={
                  <Button
                    type="primary"
                    danger
                    icon={<PlusOutlined />}
                    onClick={() => bukaBrowser("ban")}
                  >
                    Tambah Ban
                  </Button>
                }
              >
                {banList.length === 0 ? (
                  <Empty description="Belum ada hero yang di-ban" />
                ) : (
                  <List
                    dataSource={banList}
                    renderItem={(ban) => (
                      <List.Item
                        actions={[
                          <Button
                            danger
                            size="small"
                            icon={<DeleteOutlined />}
                            onClick={() => hapusDariBanList(ban)}
                            loading={loadingAksi}
                          >
                            Hapus
                          </Button>,
                        ]}
                      >
                        {ban.hero && (
                          <List.Item.Meta
                            avatar={
                              <Avatar
                                src={`${ban.hero.img}`}
                                shape="square"
                                size={48}
                              />
                            }
                            title={ban.hero.localized_name}
                            description={<Tag color="red">BANNED</Tag>}
                          />
                        )}
                      </List.Item>
                    )}
                  />
                )}
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                title="Preferred Picks"
                extra={
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => bukaBrowser("pick")}
                  >
                    Tambah Pick
                  </Button>
                }
              >
                {preferredPicks.length === 0 ? (
                  <Empty description="Belum ada preferred picks" />
                ) : (
                  <List
                    dataSource={preferredPicks}
                    renderItem={(pick) => (
                      <List.Item
                        actions={[
                          <Button
                            danger
                            size="small"
                            icon={<DeleteOutlined />}
                            onClick={() => hapusDariPreferredPicks(pick)}
                            loading={loadingAksi}
                          >
                            Hapus
                          </Button>,
                        ]}
                      >
                        {pick.hero && (
                          <List.Item.Meta
                            avatar={
                              <Avatar
                                src={`${pick.hero.img}`}
                                shape="square"
                                size={48}
                              />
                            }
                            title={pick.hero.localized_name}
                            description={<Tag color="green">PREFERRED</Tag>}
                          />
                        )}
                      </List.Item>
                    )}
                  />
                )}
              </Card>
            </Col>
          </Row>
        </Space>
      </Card>

      <HeroBrowser
        terbuka={browserTerbuka}
        onTutup={() => setBrowserTerbuka(false)}
        onPilihHero={handlePilihHero}
        jenisAksi={jenisAksi}
      />
    </div>
  );
};

export default DetailDraftPlan;
