import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

const TABS = [
  { key: 'home', label: 'Home', icon: 'grid-outline' },
  { key: 'energia', label: 'Energia', icon: 'flash-outline' },
  { key: 'dispositivos', label: 'Dispositivos', icon: 'hardware-chip-outline' },
  { key: 'cenas', label: 'Cenas', icon: 'sparkles-outline' },
  { key: 'configuracoes', label: 'Configurações', icon: 'settings-outline' },
];

const HERO_METRICS = [
  { label: 'Consumo atual', value: '1.2 kW', icon: 'flash', lib: 'Ionicons' },
  { label: 'Banco de baterias', value: '85%', icon: 'battery-charging', lib: 'MaterialCommunityIcons' },
  { label: 'Atualização', value: '31/03 · 22:30', icon: 'calendar', lib: 'Ionicons' },
];

const CLIMATE_DETAILS = [
  { label: 'Temperatura ambiente', value: '22.5°C' },
  { label: 'Temperatura bateria', value: '31.8°C' },
  { label: 'Umidade', value: '48%' },
];

const MINI_METRICS = [
  {
    id: 'solar',
    label: 'Produção solar',
    value: '1.8 kW',
    metaLabel: 'Meta diária',
    metaValue: '72%',
    progress: 0.72,
    icon: 'white-balance-sunny',
    lib: 'MaterialCommunityIcons',
  },
  {
    id: 'grid',
    label: 'Uso da rede',
    value: '0.4 kW',
    metaLabel: 'Faixa ideal',
    metaValue: 'Baixa',
    progress: 0.28,
    icon: 'flash-outline',
    lib: 'Ionicons',
  },
  {
    id: 'battery',
    label: 'Tensão da bateria',
    value: '24.8 V',
    metaLabel: 'Nível de carga',
    metaValue: '85%',
    progress: 0.85,
    icon: 'battery-medium',
    lib: 'MaterialCommunityIcons',
  },
  {
    id: 'security',
    label: 'Status de segurança',
    value: 'Normal',
    metaLabel: 'Câmeras ativas',
    metaValue: '4 / 4',
    progress: 1,
    icon: 'shield-checkmark-outline',
    lib: 'Ionicons',
  },
];

const NAV_CARDS = [
  { key: 'energia', title: 'Energia', description: 'Fluxo solar, banco de baterias, rede elétrica e histórico.', icon: 'flash-outline' },
  { key: 'dispositivos', title: 'Dispositivos', description: 'Iluminação, ar-condicionado, TV, sensores e câmeras.', icon: 'hardware-chip-outline' },
  { key: 'cenas', title: 'Cenas', description: 'Automatizações e ações rápidas para cada momento.', icon: 'sparkles-outline' },
  { key: 'configuracoes', title: 'Configurações', description: 'Usuários, integrações, preferências e regras do sistema.', icon: 'settings-outline' },
];

const ENERGY_KPIS = [
  { label: 'Produção solar', value: '1.8 kW', helper: 'Pico hoje: 2.4 kW' },
  { label: 'Rede elétrica', value: '0.4 kW', helper: 'Apoio parcial' },
  { label: 'Carga da bateria', value: '85%', helper: '24.8 V · saudável' },
];

const ENERGY_SOURCES = [
  { label: 'Solar', status: 'Ativa', statusColor: '#42e695' },
  { label: 'Baterias', status: 'Stand-by', statusColor: '#ffcc66' },
  { label: 'Rede', status: 'Suporte', statusColor: '#46b4ff' },
  { label: 'Consumo diário', status: '12.7 kWh', statusColor: '#eef6ff' },
];

const DEVICE_MODULES = [
  {
    id: 'lighting',
    title: 'Iluminação',
    subtitle: '3 ambientes ligados',
    icon: { lib: 'MaterialCommunityIcons', name: 'lightbulb-on', color: '#facc15' },
    defaultOn: true,
  },
  {
    id: 'ac',
    title: 'Ar-condicionado',
    subtitle: '22°C · automático',
    icon: { lib: 'MaterialCommunityIcons', name: 'air-conditioner', color: '#38bdf8' },
    defaultOn: true,
  },
  {
    id: 'tv',
    title: 'TV',
    subtitle: 'Desligada',
    icon: { lib: 'FontAwesome5', name: 'tv', color: '#60a5fa' },
    defaultOn: false,
  },
  {
    id: 'cameras',
    title: 'Câmeras',
    subtitle: '4 ativas',
    icon: { lib: 'MaterialCommunityIcons', name: 'cctv', color: '#f87171' },
    defaultOn: true,
  },
  {
    id: 'doors',
    title: 'Portas',
    subtitle: '1 aberta',
    icon: { lib: 'MaterialCommunityIcons', name: 'door-open', color: '#e2e8f0' },
    defaultOn: false,
  },
  {
    id: 'humidity',
    title: 'Sensor umidade',
    subtitle: '48% ambiente',
    icon: { lib: 'MaterialCommunityIcons', name: 'water-percent', color: '#38bdf8' },
    defaultOn: true,
  },
  {
    id: 'temperature',
    title: 'Temperatura',
    subtitle: '22.5°C',
    icon: { lib: 'MaterialCommunityIcons', name: 'thermometer', color: '#facc15' },
    defaultOn: true,
  },
  {
    id: 'scenesShortcut',
    title: 'Ir para cenas',
    subtitle: 'Automatizar dispositivos',
    icon: { lib: 'MaterialCommunityIcons', name: 'magic-staff', color: '#4ade80' },
    defaultOn: null,
    goTo: 'cenas',
  },
];

const SCENES = [
  { id: 'arrival', title: 'Chegada', description: 'Liga luzes da entrada, abre portão e ajusta climatização.' },
  { id: 'night', title: 'Noite', description: 'Desliga áreas secundárias e reforça segurança.' },
  { id: 'cinema', title: 'Cinema', description: 'Liga TV, ajusta iluminação e mantém ar-condicionado.' },
  { id: 'away', title: 'Ausente', description: 'Fecha acessos, ativa câmeras e reduz consumo.' },
];

const SCHEDULES = [
  { title: 'Cena Noite', details: 'Todos os dias · 22:00' },
  { title: 'Chegada', details: 'Geolocalização · ao aproximar' },
  { title: 'Ausente', details: 'Ao armar segurança' },
];

const SETTINGS = [
  { key: 'darkTheme', title: 'Tema escuro', helper: 'Interface principal da dashboard', enabled: true },
  { key: 'realtime', title: 'Atualização em tempo real', helper: 'Refresh automático dos widgets', enabled: true },
  { key: 'alerts', title: 'Notificações', helper: 'Alertas de segurança e energia', enabled: false },
  { key: 'weather', title: 'Integração climatempo', helper: 'Atualizar dados meteorológicos', enabled: true },
];

const ADMIN_LINKS = [
  { id: 'energia', icon: 'flash-outline', label: 'Regras de energia', goTo: 'energia' },
  { id: 'dispositivos', icon: 'hardware-chip-outline', label: 'Cadastro de dispositivos', goTo: 'dispositivos' },
  { id: 'cenas', icon: 'sparkles-outline', label: 'Automatizações', goTo: 'cenas' },
  { id: 'home', icon: 'home-outline', label: 'Painel principal', goTo: 'home' },
];

const USERS = [
  { name: 'Eduardo', role: 'Administrador', badge: { label: 'Online', color: '#42e695' } },
  { name: 'Usuário Casa', role: 'Morador', badge: { label: 'Ativo', color: '#46b4ff' } },
  { name: 'Visitante', role: 'Restrito', badge: { label: 'Limitado', color: '#94a3b8' } },
];

const LANDING_FEATURES = [
  {
    icon: 'sparkles-outline',
    title: 'Dashboards em tempo real',
    description: 'Energia, dispositivos e segurança atualizados segundo a segundo.',
  },
  {
    icon: 'shield-checkmark-outline',
    title: 'Segurança proativa',
    description: 'Alertas contextuais e acesso remoto aos sensores críticos.',
  },
  {
    icon: 'hardware-chip-outline',
    title: 'Automação intuitiva',
    description: 'Cenas inteligentes criadas em poucos toques para cada rotina.',
  },
];

const iconRenderers = {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
};

const IconBadge = ({ lib = 'Ionicons', name, size = 22, color = '#eef6ff' }) => {
  const Component = iconRenderers[lib] || Ionicons;
  return <Component name={name} size={size} color={color} />;
};

export default function App() {
  const [authStage, setAuthStage] = useState('landing');
  const [activePage, setActivePage] = useState('home');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' });
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 768;
  const [deviceState, setDeviceState] = useState(() => {
    const initial = {};
    DEVICE_MODULES.forEach(({ id, defaultOn }) => {
      if (typeof defaultOn === 'boolean') {
        initial[id] = defaultOn;
      }
    });
    return initial;
  });

  const resetAuthForms = () => {
    setLoginForm({ email: '', password: '' });
    setSignupForm({ name: '', email: '', password: '' });
  };

  const goToLanding = () => {
    resetAuthForms();
    setAuthStage('landing');
  };

  const goToDashboard = () => {
    resetAuthForms();
    setAuthStage('dashboard');
    setActivePage('home');
  };

  const handleLoginChange = (field, value) => {
    setLoginForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSignupChange = (field, value) => {
    setSignupForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleDevice = (id) => {
    setDeviceState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const homeContent = (
    <View style={styles.pageContent}>
      <View style={[styles.heroRow, isSmallScreen && styles.stackColumn]}>
        <View style={[styles.glassCard, styles.heroCard, isSmallScreen && styles.fullWidthCard]}>
          <ImageBackground
            source={{
              uri:
                'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
            }}
            style={styles.heroImage}
            imageStyle={styles.heroImageInner}
          >
            <View style={styles.heroOverlay}>
              <View style={[styles.heroHeader, isSmallScreen && styles.heroHeaderMobile]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionTitle}>Visão geral da residência</Text>
                  <Text style={styles.heroTitle}>Casa inteligente em tempo real</Text>
                  <Text style={styles.heroSubtitle}>
                    Acompanhe consumo, energia solar, bateria, temperatura e segurança em uma única dashboard.
                  </Text>
                </View>
                <View style={[styles.statusChip, isSmallScreen && styles.statusChipMobile]}>
                  <Ionicons name="cloud-outline" size={18} color="#eef6ff" />
                  <Text style={styles.statusChipText}>26°C · Parcialmente nublado</Text>
                </View>
              </View>
              {isSmallScreen ? (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalScroll}
                >
                  {HERO_METRICS.map((metric) => (
                    <View key={metric.label} style={[styles.statusChipWide, styles.statusChipWideMobile]}>
                      <IconBadge lib={metric.lib} name={metric.icon} size={18} color="#eef6ff" />
                      <Text style={styles.statusChipLabel}>{metric.label}</Text>
                      <Text style={styles.statusChipValue}>{metric.value}</Text>
                    </View>
                  ))}
                </ScrollView>
              ) : (
                <View style={styles.heroMetricRow}>
                  {HERO_METRICS.map((metric) => (
                    <View key={metric.label} style={styles.statusChipWide}>
                      <IconBadge lib={metric.lib} name={metric.icon} size={18} color="#eef6ff" />
                      <Text style={styles.statusChipLabel}>{metric.label}</Text>
                      <Text style={styles.statusChipValue}>{metric.value}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </ImageBackground>
        </View>
        <View style={[styles.glassCard, styles.climateCard, isSmallScreen && styles.fullWidthCard]}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Clima e conforto</Text>
              <Text style={styles.sectionHeading}>Ambiente interno</Text>
            </View>
            <Ionicons name="thermometer-outline" size={28} color="#46b4ff" />
          </View>
          <View style={styles.weatherBox}>
            <View>
              <Text style={styles.weatherLocation}>Blumenau, SC</Text>
              <Text style={styles.weatherValue}>26°C</Text>
              <Text style={styles.weatherHelper}>Sensação térmica de 27°C</Text>
            </View>
            <Ionicons name="partly-sunny-outline" size={40} color="#facc15" />
          </View>
          {CLIMATE_DETAILS.map((item) => (
            <View key={item.label} style={styles.listItem}>
              <Text style={styles.metricLabel}>{item.label}</Text>
              <Text style={styles.metricValueSmall}>{item.value}</Text>
            </View>
          ))}
          <Pressable style={styles.fullButton} onPress={() => setActivePage('energia')}>
            <Text style={styles.fullButtonText}>Ver clima e energia</Text>
          </Pressable>
        </View>
      </View>

      {isSmallScreen ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {MINI_METRICS.map((metric) => (
            <Pressable
              key={metric.id}
              style={[styles.miniCard, styles.mobileCard]}
              onPress={() => setActivePage('energia')}
            >
              <View style={styles.iconWrap}>
                <IconBadge lib={metric.lib} name={metric.icon} size={22} />
              </View>
              <Text style={styles.metricLabel}>{metric.label}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>{metric.metaLabel}</Text>
                <Text style={styles.metaValue}>{metric.metaValue}</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${metric.progress * 100}%` }]} />
              </View>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.gridRow}>
          {MINI_METRICS.map((metric) => (
            <Pressable key={metric.id} style={styles.miniCard} onPress={() => setActivePage('energia')}>
              <View style={styles.iconWrap}>
                <IconBadge lib={metric.lib} name={metric.icon} size={22} />
              </View>
              <Text style={styles.metricLabel}>{metric.label}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.metaLabel}>{metric.metaLabel}</Text>
                <Text style={styles.metaValue}>{metric.metaValue}</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${metric.progress * 100}%` }]} />
              </View>
            </Pressable>
          ))}
        </View>
      )}

      {isSmallScreen ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {NAV_CARDS.map((card) => (
            <Pressable
              key={card.key}
              style={[styles.navCard, styles.mobileNavCard]}
              onPress={() => setActivePage(card.key)}
            >
              <View style={styles.iconWrap}>
                <Ionicons name={card.icon} size={22} color="#eef6ff" />
              </View>
              <Text style={styles.navCardTitle}>{card.title}</Text>
              <Text style={styles.navCardDescription}>{card.description}</Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.gridRow}>
          {NAV_CARDS.map((card) => (
            <Pressable key={card.key} style={styles.navCard} onPress={() => setActivePage(card.key)}>
              <View style={styles.iconWrap}>
                <Ionicons name={card.icon} size={22} color="#eef6ff" />
              </View>
              <Text style={styles.navCardTitle}>{card.title}</Text>
              <Text style={styles.navCardDescription}>{card.description}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );

  const energiaContent = (
    <View style={styles.pageContent}>
      <View style={[styles.heroRow, isSmallScreen && styles.stackColumn]}>
        <View style={[styles.glassCard, styles.energyCard, isSmallScreen && styles.fullWidthCard]}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Energia</Text>
              <Text style={styles.sectionHeading}>Dashboard energética</Text>
            </View>
            <Pressable style={styles.quickButton} onPress={() => setActivePage('home')}>
              <Text style={styles.quickButtonText}>Voltar para Home</Text>
              <Ionicons name="home" size={18} color="#eef6ff" />
            </Pressable>
          </View>
          <View style={styles.mockChart}>
            <View style={[styles.chartLine, styles.chartLinePrimary]} />
            <View style={[styles.chartLine, styles.chartLineSecondary]} />
          </View>
          <View style={[styles.gridRow, isSmallScreen && styles.stackColumn]}>
            {ENERGY_KPIS.map((kpi) => (
              <View key={kpi.label} style={[styles.kpiBox, isSmallScreen && styles.fullWidthCard]}>
                <Text style={styles.metricLabel}>{kpi.label}</Text>
                <Text style={styles.metricValue}>{kpi.value}</Text>
                <Text style={styles.metaLabel}>{kpi.helper}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={[styles.glassCard, styles.summaryCard, isSmallScreen && styles.fullWidthCard]}>
          <Text style={styles.sectionTitle}>Resumo</Text>
          <Text style={styles.sectionHeading}>Fontes disponíveis</Text>
          {ENERGY_SOURCES.map((item) => (
            <View key={item.label} style={styles.listItem}>
              <Text style={styles.metricLabel}>{item.label}</Text>
              <Text style={[styles.metricValueSmall, { color: item.statusColor }]}>{item.status}</Text>
            </View>
          ))}
          <Pressable style={styles.fullButtonPrimary}>
            <Text style={styles.fullButtonText}>Exportar relatório</Text>
          </Pressable>
          <Pressable style={styles.fullButtonOutline} onPress={() => setActivePage('configuracoes')}>
            <Text style={styles.fullButtonText}>Configurar regras</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );

  const dispositivosContent = (
    <View style={styles.pageContent}>
      <View style={[styles.glassCard, styles.fullWidthCard]}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Dispositivos</Text>
            <Text style={styles.sectionHeading}>Controle de módulos</Text>
          </View>
          <View style={[styles.buttonGroup, isSmallScreen && styles.buttonGroupStack]}>
            <Pressable style={styles.fullButtonPrimary}>
              <Text style={styles.fullButtonText}>Adicionar dispositivo</Text>
            </Pressable>
            <Pressable style={styles.fullButtonOutline} onPress={() => setActivePage('home')}>
              <Text style={styles.fullButtonText}>Voltar</Text>
            </Pressable>
          </View>
        </View>
        <View style={[styles.gridRow, isSmallScreen && styles.stackColumn]}>
          {DEVICE_MODULES.map((device) => (
            <View key={device.id} style={[styles.deviceCard, isSmallScreen && styles.fullWidthCard]}>
              <View style={styles.deviceHeader}>
                <IconBadge
                  lib={device.icon.lib}
                  name={device.icon.name}
                  size={26}
                  color={device.icon.color}
                />
                {typeof device.defaultOn === 'boolean' ? (
                  <Switch
                    value={deviceState[device.id]}
                    onValueChange={() => toggleDevice(device.id)}
                    trackColor={{ false: '#475569', true: '#42e695' }}
                    thumbColor="#0f172a"
                  />
                ) : (
                  <Pressable onPress={() => device.goTo && setActivePage(device.goTo)}>
                    <Ionicons name="chevron-forward" size={18} color="#eef6ff" />
                  </Pressable>
                )}
              </View>
              <Text style={styles.deviceTitle}>{device.title}</Text>
              <Text style={styles.deviceSubtitle}>{device.subtitle}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );

  const cenasContent = (
    <View style={styles.pageContent}>
      <View style={[styles.heroRow, isSmallScreen && styles.stackColumn]}>
        <View style={[styles.glassCard, styles.sceneCard, isSmallScreen && styles.fullWidthCard]}> 
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Cenas</Text>
              <Text style={styles.sectionHeading}>Automatizações da casa</Text>
            </View>
            <Pressable style={styles.fullButtonOutline} onPress={() => setActivePage('home')}>
              <Text style={styles.fullButtonText}>Voltar para Home</Text>
            </Pressable>
          </View>
          <View style={[styles.gridRow, isSmallScreen && styles.stackColumn]}>
            {SCENES.map((scene) => (
              <View key={scene.id} style={[styles.sceneCardItem, isSmallScreen && styles.fullWidthCard]}>
                <View style={styles.sceneBadge}>
                  <Ionicons name="sparkles-outline" size={18} color="#eef6ff" />
                </View>
                <Text style={styles.sceneTitle}>{scene.title}</Text>
                <Text style={styles.sceneDescription}>{scene.description}</Text>
                <View style={[styles.sceneButtonRow, isSmallScreen && styles.buttonGroupStack]}>
                  <Pressable style={[styles.scenePrimaryButton, isSmallScreen && styles.fullWidthCard]}>
                    <Text style={styles.scenePrimaryText}>Ativar</Text>
                  </Pressable>
                  <Pressable style={[styles.sceneOutlineButton, isSmallScreen && styles.fullWidthCard]}>
                    <Text style={styles.scenePrimaryText}>Editar</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        </View>
        <View style={[styles.glassCard, styles.agendaCard, isSmallScreen && styles.fullWidthCard]}>
          <Text style={styles.sectionTitle}>Agendamentos</Text>
          <Text style={styles.sectionHeading}>Execução automática</Text>
          {SCHEDULES.map((schedule) => (
            <View key={schedule.title} style={styles.listItem}>
              <Text style={styles.sceneTitle}>{schedule.title}</Text>
              <Text style={styles.sceneDescription}>{schedule.details}</Text>
            </View>
          ))}
          <Pressable style={styles.fullButtonPrimary}>
            <Text style={styles.fullButtonText}>Nova cena</Text>
          </Pressable>
          <Pressable style={styles.fullButtonOutline} onPress={() => setActivePage('dispositivos')}>
            <Text style={styles.fullButtonText}>Ver dispositivos</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );

  const configuracoesContent = (
    <View style={styles.pageContent}>
      <View style={[styles.heroRow, isSmallScreen && styles.stackColumn]}>
        <View style={[styles.glassCard, styles.settingsCard, isSmallScreen && styles.fullWidthCard]}>
          <Text style={styles.sectionTitle}>Configurações</Text>
          <Text style={styles.sectionHeading}>Preferências do sistema</Text>
          {SETTINGS.map((setting) => (
            <View key={setting.key} style={styles.listItem}>
              <View>
                <Text style={styles.deviceTitle}>{setting.title}</Text>
                <Text style={styles.deviceSubtitle}>{setting.helper}</Text>
              </View>
              <Switch
                value={setting.enabled}
                disabled
                trackColor={{ false: '#475569', true: '#42e695' }}
                thumbColor="#0f172a"
              />
            </View>
          ))}
        </View>
        <View style={[styles.glassCard, styles.adminCard, isSmallScreen && styles.fullWidthCard]}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Administração</Text>
              <Text style={styles.sectionHeading}>Acesso rápido</Text>
            </View>
            <Pressable style={styles.fullButtonOutline} onPress={() => setActivePage('home')}>
              <Text style={styles.fullButtonText}>Voltar para Home</Text>
            </Pressable>
          </View>
          <View style={[styles.gridRow, isSmallScreen && styles.stackColumn]}>
            {ADMIN_LINKS.map((link) => (
              <Pressable
                key={link.id}
                style={[styles.quickLink, isSmallScreen && styles.fullWidthCard]}
                onPress={() => setActivePage(link.goTo)}
              >
                <View style={styles.quickLinkContent}>
                  <Ionicons name={link.icon} size={18} color="#eef6ff" />
                  <Text style={styles.quickLinkText}>{link.label}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#eef6ff" />
              </Pressable>
            ))}
          </View>
          <View style={styles.usersTable}>
            {USERS.map((user) => (
              <View key={user.name} style={styles.userRow}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userRole}>{user.role}</Text>
                <View style={[styles.userBadge, { backgroundColor: `${user.badge.color}22` }]}> 
                  <Text style={[styles.userBadgeText, { color: user.badge.color }]}>{user.badge.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );

  const landingContent = (
    <View style={styles.landingWrapper}>
      <View style={styles.landingIntro}>
        <View style={styles.brandRow}>
          <View style={styles.brandBadge}>
            <Ionicons name="home" size={20} color="#eef6ff" />
          </View>
          <View>
            <Text style={styles.brandTitle}>Smart Home</Text>
            <Text style={styles.brandSubtitle}>Automação residencial conectada</Text>
          </View>
        </View>
        <Text style={styles.landingEyebrow}>Bem-vindo</Text>
        <Text style={styles.landingTitle}>Domine sua casa inteligente em um só painel</Text>
        <Text style={styles.landingDescription}>
          Acompanhe produção solar, consumo, dispositivos e segurança com alertas em tempo real. Entre para
          personalizar suas cenas e convidar o resto da família.
        </Text>
        <View style={[styles.landingCtas, isSmallScreen && styles.buttonGroupStack]}>
          <Pressable style={[styles.landingPrimaryCta, isSmallScreen && styles.fullWidthCard]} onPress={() => setAuthStage('login')}>
            <Text style={styles.fullButtonText}>Entrar</Text>
          </Pressable>
          <Pressable
            style={[styles.landingSecondaryCta, isSmallScreen && styles.fullWidthCard]}
            onPress={() => setAuthStage('signup')}
          >
            <Text style={styles.fullButtonText}>Criar conta</Text>
          </Pressable>
        </View>
      </View>
      <View style={[styles.landingFeatureGrid, isSmallScreen && styles.stackColumn]}>
        {LANDING_FEATURES.map((feature) => (
          <View key={feature.title} style={[styles.landingFeatureCard, isSmallScreen && styles.fullWidthCard]}>
            <Ionicons name={feature.icon} size={22} color="#46b4ff" />
            <Text style={styles.landingFeatureTitle}>{feature.title}</Text>
            <Text style={styles.landingFeatureDescription}>{feature.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const loginContent = (
    <View style={styles.authCard}>
      <Pressable style={styles.backLink} onPress={goToLanding}>
        <Ionicons name="chevron-back" size={18} color="#eef6ff" />
        <Text style={styles.backLinkText}>Voltar</Text>
      </Pressable>
      <Text style={styles.authHeader}>Entrar na plataforma</Text>
      <Text style={styles.authDescription}>Use suas credenciais para acessar o dashboard.</Text>
      <TextInput
        style={styles.inputField}
        placeholder="E-mail"
        placeholderTextColor="#94a3b8"
        keyboardType="email-address"
        autoCapitalize="none"
        value={loginForm.email}
        onChangeText={(text) => handleLoginChange('email', text)}
      />
      <TextInput
        style={styles.inputField}
        placeholder="Senha"
        placeholderTextColor="#94a3b8"
        secureTextEntry
        value={loginForm.password}
        onChangeText={(text) => handleLoginChange('password', text)}
      />
      <Pressable style={styles.fullButtonPrimary} onPress={goToDashboard}>
        <Text style={styles.fullButtonText}>Entrar</Text>
      </Pressable>
      <Pressable style={styles.linkButton} onPress={() => setAuthStage('signup')}>
        <Text style={styles.linkButtonText}>Criar nova conta</Text>
      </Pressable>
    </View>
  );

  const signupContent = (
    <View style={styles.authCard}>
      <Pressable style={styles.backLink} onPress={goToLanding}>
        <Ionicons name="chevron-back" size={18} color="#eef6ff" />
        <Text style={styles.backLinkText}>Voltar</Text>
      </Pressable>
      <Text style={styles.authHeader}>Criar uma conta</Text>
      <Text style={styles.authDescription}>Convide sua família e personalize as regras do lar.</Text>
      <TextInput
        style={styles.inputField}
        placeholder="Nome"
        placeholderTextColor="#94a3b8"
        value={signupForm.name}
        onChangeText={(text) => handleSignupChange('name', text)}
      />
      <TextInput
        style={styles.inputField}
        placeholder="E-mail"
        placeholderTextColor="#94a3b8"
        keyboardType="email-address"
        autoCapitalize="none"
        value={signupForm.email}
        onChangeText={(text) => handleSignupChange('email', text)}
      />
      <TextInput
        style={styles.inputField}
        placeholder="Senha"
        placeholderTextColor="#94a3b8"
        secureTextEntry
        value={signupForm.password}
        onChangeText={(text) => handleSignupChange('password', text)}
      />
      <Pressable style={styles.fullButtonPrimary} onPress={goToDashboard}>
        <Text style={styles.fullButtonText}>Criar conta</Text>
      </Pressable>
      <Pressable style={styles.linkButton} onPress={() => setAuthStage('login')}>
        <Text style={styles.linkButtonText}>Já tenho conta</Text>
      </Pressable>
    </View>
  );

  const pages = {
    home: homeContent,
    energia: energiaContent,
    dispositivos: dispositivosContent,
    cenas: cenasContent,
    configuracoes: configuracoesContent,
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.backgroundLayer} />
      {authStage === 'dashboard' ? (
        <View style={[styles.container, isSmallScreen && styles.containerMobile]}>
          <View style={[styles.topBar, isSmallScreen && styles.topBarMobile]}>
            <View style={styles.brandRow}>
              <View>
                <Text style={styles.brandTitle}>Smart Home</Text>
                <Text style={styles.brandSubtitle}>Painel web de automação residencial</Text>
              </View>
            </View>
            <View style={[styles.userBadgeLarge, isSmallScreen && styles.userBadgeMobile]}>
              <View style={styles.userBadgeHeader}>
                <View style={styles.userNameRow}>
                  <Ionicons name="person-circle-outline" size={22} color="#eef6ff" />
                  <Text style={styles.userName}>Eduardo</Text>
                  <View style={styles.userStatusPill}>
                    <Ionicons name="ellipse" size={8} color="#42e695" />
                    <Text style={styles.userStatusText}>Sessão ativa</Text>
                  </View>
                </View>
                <Pressable onPress={goToLanding}>
                  <Text style={styles.logoutLink}>Sair</Text>
                </Pressable>
              </View>
              <Text style={styles.userBadgeRole}>Administrador</Text>
            </View>
          </View>
          <ScrollView
            contentContainerStyle={[styles.scrollContent, isSmallScreen && styles.scrollContentMobile]}
          >
            {pages[activePage]}
          </ScrollView>
          {isSmallScreen && (
            <View style={styles.mobileBottomNav}>
              {TABS.map((tab) => (
                <Pressable
                  key={`mobile-${tab.key}`}
                  style={[styles.mobileNavButton, activePage === tab.key && styles.mobileNavButtonActive]}
                  onPress={() => setActivePage(tab.key)}
                >
                  <Ionicons
                    name={tab.icon}
                    size={20}
                    color={activePage === tab.key ? '#0f172a' : '#eef6ff'}
                  />
                  <Text
                    style={[styles.mobileNavLabel, activePage === tab.key && styles.mobileNavLabelActive]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.authContainer}>
          {authStage === 'landing' && landingContent}
          {authStage === 'login' && loginContent}
          {authStage === 'signup' && signupContent}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#050b15',
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#050b15',
    opacity: 0.94,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  containerMobile: {
    paddingHorizontal: 12,
    paddingBottom: 120,
  },
  topBar: {
    marginTop: 35,
    marginBottom: 16,
    paddingVertical: 4,
    paddingHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    rowGap: 12,
    columnGap: 18,
  },
  topBarMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flexShrink: 0,
  },
  brandBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(70,180,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  brandTitle: {
    color: '#eef6ff',
    fontSize: 18,
    fontWeight: '600',
  },
  brandSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
  },
  userBadgeLarge: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignSelf: 'stretch',
    width: '100%',
    maxWidth: '100%',
  },
  userBadgeMobile: {
    gap: 8,
    width: '100%',
  },
  userBadgeIdentity: {
    flex: 1,
    justifyContent: 'center',
  },
  userDetails: {
    flex: 1,
    gap: 2,
  },
  userBadgeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  userStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(66,230,149,0.15)',
    flexShrink: 0,
  },
  userStatusText: {
    color: '#c7ffd6',
    fontWeight: '600',
    fontSize: 11,
  },
  userBadgeRole: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '500',
  },
  scrollContent: {
    paddingBottom: 80,
  },
  scrollContentMobile: {
    paddingBottom: 160,
  },
  pageContent: {
    gap: 24,
  },
  heroRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  stackColumn: {
    flexDirection: 'column',
  },
  glassCard: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
    backgroundColor: 'rgba(14,28,48,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(120,190,255,0.18)',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  heroCard: {
    minWidth: 280,
    flex: 1.4,
    padding: 0,
  },
  fullWidthCard: {
    width: '100%',
    flexBasis: '100%',
    gap: 16,
  },
  heroImage: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  heroImageInner: {
    borderRadius: 24,
  },
  heroOverlay: {
    padding: 24,
    backgroundColor: 'rgba(5,11,21,0.6)',
    gap: 24,
  },
  heroHeader: {
    flexDirection: 'row',
    gap: 16,
  },
  heroHeaderMobile: {
    flexDirection: 'column',
  },
  sectionTitle: {
    color: '#8fb4d9',
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  heroTitle: {
    color: '#eef6ff',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
  },
  heroSubtitle: {
    color: '#d6e4ff',
    fontSize: 14,
    lineHeight: 20,
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(7,17,31,0.6)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  statusChipMobile: {
    alignSelf: 'flex-start',
  },
  statusChipText: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  heroMetricRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  horizontalScroll: {
    flexDirection: 'row',
    gap: 12,
    paddingRight: 24,
  },
  statusChipWide: {
    flex: 1,
    minWidth: 120,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(7,17,31,0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  statusChipWideMobile: {
    flex: undefined,
    width: 220,
  },
  statusChipLabel: {
    color: '#cbd5f5',
    flex: 1,
    fontSize: 12,
  },
  statusChipValue: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  climateCard: {
    minWidth: 260,
    flex: 0.8,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeading: {
    color: '#eef6ff',
    fontSize: 20,
    fontWeight: '600',
  },
  weatherBox: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: 'rgba(70,180,255,0.12)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherLocation: {
    color: '#94a3b8',
  },
  weatherValue: {
    color: '#eef6ff',
    fontSize: 32,
    fontWeight: '700',
  },
  weatherHelper: {
    color: '#46b4ff',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  metricLabel: {
    color: '#a8bdd9',
  },
  metricValueSmall: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  fullButton: {
    marginTop: 12,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#46b4ff',
  },
  fullButtonPrimary: {
    marginTop: 16,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#46b4ff',
  },
  fullButtonOutline: {
    marginTop: 12,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  fullButtonText: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  miniCard: {
    flex: 1,
    minWidth: 200,
    padding: 18,
    borderRadius: 22,
    backgroundColor: 'rgba(20,40,68,0.8)',
    borderWidth: 1,
    borderColor: 'rgba(120,190,255,0.18)',
    gap: 10,
  },
  mobileCard: {
    width: 240,
    flexBasis: 'auto',
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(70,180,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  metricValue: {
    color: '#eef6ff',
    fontSize: 24,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    color: '#94a3b8',
    fontSize: 12,
  },
  metaValue: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  progressFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#46b4ff',
  },
  navCard: {
    flex: 1,
    minWidth: 200,
    padding: 18,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    gap: 12,
  },
  mobileNavCard: {
    width: 260,
    flexBasis: 'auto',
  },
  navCardTitle: {
    color: '#eef6ff',
    fontSize: 18,
    fontWeight: '600',
  },
  navCardDescription: {
    color: '#94a3b8',
  },
  energyCard: {
    flex: 1.3,
  },
  quickButton: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(70,180,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  quickButtonText: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  mockChart: {
    height: 180,
    borderRadius: 20,
    backgroundColor: 'rgba(70,180,255,0.08)',
    marginVertical: 20,
    overflow: 'hidden',
  },
  chartLine: {
    position: 'absolute',
    height: 4,
    borderRadius: 999,
    width: '120%',
    left: '-10%',
  },
  chartLinePrimary: {
    top: '40%',
    backgroundColor: '#42e695',
  },
  chartLineSecondary: {
    top: '60%',
    backgroundColor: '#46b4ff',
  },
  kpiBox: {
    flex: 1,
    minWidth: 180,
    padding: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    gap: 6,
  },
  summaryCard: {
    flex: 0.8,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  buttonGroupStack: {
    flexDirection: 'column',
    width: '100%',
  },
  deviceCard: {
    flex: 1,
    minWidth: 180,
    padding: 18,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    gap: 6,
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deviceTitle: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  deviceSubtitle: {
    color: '#94a3b8',
    fontSize: 13,
  },
  sceneCard: {
    flex: 1.3,
  },
  sceneCardItem: {
    flex: 1,
    minWidth: 220,
    padding: 18,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    gap: 10,
  },
  sceneBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  sceneTitle: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  sceneDescription: {
    color: '#94a3b8',
  },
  sceneButtonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  scenePrimaryButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#46b4ff',
  },
  sceneOutlineButton: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  scenePrimaryText: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  agendaCard: {
    flex: 0.8,
  },
  settingsCard: {
    flex: 0.9,
  },
  adminCard: {
    flex: 1.1,
    gap: 16,
  },
  quickLink: {
    flex: 1,
    minWidth: 200,
    borderRadius: 18,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quickLinkContent: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  quickLinkText: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  usersTable: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 20,
  },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  userName: {
    color: '#eef6ff',
    fontWeight: '600',
  },
  userRole: {
    color: '#94a3b8',
    flex: 1,
    textAlign: 'center',
  },
  userBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  userBadgeText: {
    fontWeight: '600',
  },
  authContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 36,
    gap: 24,
  },
  landingWrapper: {
    gap: 24,
    width: '100%',
    maxWidth: 960,
    alignSelf: 'center',
  },
  landingIntro: {
    padding: 24,
    borderRadius: 28,
    backgroundColor: 'rgba(14,28,48,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(120,190,255,0.18)',
    gap: 16,
  },
  landingEyebrow: {
    color: '#8fb4d9',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  landingTitle: {
    color: '#eef6ff',
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 38,
  },
  landingDescription: {
    color: '#cbd5f5',
    fontSize: 15,
    lineHeight: 22,
  },
  landingCtas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  landingPrimaryCta: {
    flexGrow: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#46b4ff',
  },
  landingSecondaryCta: {
    flexGrow: 1,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  landingFeatureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  landingFeatureCard: {
    flex: 1,
    minWidth: 180,
    padding: 18,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    gap: 8,
  },
  landingFeatureTitle: {
    color: '#eef6ff',
    fontWeight: '600',
    fontSize: 16,
  },
  landingFeatureDescription: {
    color: '#94a3b8',
    fontSize: 13,
  },
  authCard: {
    padding: 24,
    borderRadius: 24,
    backgroundColor: 'rgba(14,28,48,0.92)',
    borderWidth: 1,
    borderColor: 'rgba(120,190,255,0.18)',
    gap: 12,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
  },
  authHeader: {
    color: '#eef6ff',
    fontSize: 24,
    fontWeight: '700',
  },
  authDescription: {
    color: '#94a3b8',
    marginBottom: 8,
  },
  inputField: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#eef6ff',
    backgroundColor: 'rgba(5,11,21,0.6)',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  linkButtonText: {
    color: '#46b4ff',
    fontWeight: '600',
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
  },
  backLinkText: {
    color: '#cbd5f5',
    fontWeight: '500',
  },
  logoutLink: {
    color: '#f87171',
    fontWeight: '600',
  },
  mobileBottomNav: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 32,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(7,17,31,0.95)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 6,
  },
  mobileNavButton: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    borderRadius: 999,
  },
  mobileNavButtonActive: {
    backgroundColor: '#46b4ff',
  },
  mobileNavLabel: {
    color: '#eef6ff',
    fontSize: 11,
    fontWeight: '500',
  },
  mobileNavLabelActive: {
    color: '#0f172a',
  },
});
