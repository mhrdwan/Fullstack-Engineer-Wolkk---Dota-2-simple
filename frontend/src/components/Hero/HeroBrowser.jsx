import { useState, useEffect } from "react";
import {
  Modal,
  Input,
  List,
  Card,
  Avatar,
  Button,
  Spin,
  Empty,
  Tag,
} from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useHeroStore from "../../store/heroStore";

const HeroBrowser = ({ terbuka, onTutup, onPilihHero, jenisAksi }) => {
  const [pencarian, setPencarian] = useState("");
  const { daftarHeroes, loading, muatDaftarHeroes } = useHeroStore();

  useEffect(() => {
    if (terbuka && daftarHeroes.length === 0) {
      muatDaftarHeroes();
    }
  }, [terbuka, daftarHeroes.length, muatDaftarHeroes]);

  const heroTerfilter = daftarHeroes.filter((hero) =>
    hero.localized_name.toLowerCase().includes(pencarian.toLowerCase()),
  );

  const handlePilihHero = (hero) => {
    onPilihHero(hero);
    onTutup();
  };

  return (
    <Modal
      title={`Pilih Hero untuk ${jenisAksi === "ban" ? "Ban List" : "Preferred Picks"}`}
      open={terbuka}
      onCancel={onTutup}
      footer={null}
      width={800}
      destroyOnClose
    >
      <Input
        placeholder="Cari hero..."
        prefix={<SearchOutlined />}
        value={pencarian}
        onChange={(e) => setPencarian(e.target.value)}
        style={{ marginBottom: 16 }}
        size="large"
      />

      {loading ? (
        <div style={{ textAlign: "center", padding: "50px 0" }}>
          <Spin size="large" />
        </div>
      ) : heroTerfilter.length === 0 ? (
        <Empty description="Tidak ada hero ditemukan" />
      ) : (
        <List
          grid={{ gutter: 8, xs: 2, sm: 3, md: 4, lg: 5 }}
          dataSource={heroTerfilter}
          style={{ maxHeight: "500px", overflowY: "auto" }}
          renderItem={(hero) => (
            <List.Item>
              <Card
                hoverable
                onClick={() => handlePilihHero(hero)}
                cover={
                  <img
                    alt={hero.localized_name}
                    src={`${hero.img}`}
                    style={{ height: 100, objectFit: "cover" }}
                  />
                }
                bodyStyle={{ padding: 8 }}
              >
                <Card.Meta
                  title={
                    <div style={{ fontSize: 12, textAlign: "center" }}>
                      {hero.localized_name}
                    </div>
                  }
                />
              </Card>
            </List.Item>
          )}
        />
      )}
    </Modal>
  );
};

export default HeroBrowser;
