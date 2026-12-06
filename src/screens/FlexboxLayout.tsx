// Task 2: recreation of the midsemester "Home" screen using ONLY Flexbox
// Layout: header (top bar) / scrollable body / fixed footer (tab bar)
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const C = {
  bg: '#0F1012', card: '#1B1D1F', green: '#1F3A30', greenText: '#9FD8B8',
  text: '#FFFFFF', muted: '#A1A1AA', chip: '#2A2D30',
};

const STOCKS = [
  { id: 1, name: 'Millmando', tag: '0.523', info: '15.8% returns in 3 months', color: '#D9A15B' },
  { id: 2, name: 'Millmando', tag: '0.267', info: '7.5% returns in 9 months', color: '#2F5FA8' },
  { id: 3, name: 'Millmando', tag: '0.310', info: '9.1% returns in 6 months', color: '#3C7A5A' },
];
const ACTIVE = [
  { id: 1, color: '#7A6F63' }, { id: 2, color: '#C9CED3' }, { id: 3, color: '#2F5FA8' },
];
const TABS = ['Home', 'Energy', 'Invest', 'Feed'];

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={s.sectionHeader}>
      <Text style={s.sectionTitle}>{title}</Text>
      <View style={s.seeAll}><Text style={s.seeAllText}>See all  ›</Text></View>
    </View>
  );
}

export default function FlexboxLayout() {
  return (
    <View style={s.screen}>
      {/* HEADER */}
      <View style={s.header}>
        <View style={s.headerIcon}><Text style={s.headerIconText}>!</Text></View>
      </View>

      {/* SCROLLABLE BODY */}
      <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
        {/* Total investment card */}
        <View style={s.totalCard}>
          <View style={s.totalLeft}>
            <View style={s.increaseChip}><Text style={s.increaseText}>▲ 5.041% aggregated increase</Text></View>
            <Text style={s.totalLabel}>Total investment</Text>
            <Text style={s.totalValue}>$4,251.56</Text>
          </View>
          <View style={s.totalArt}><Text style={s.totalArtText}>🌱</Text></View>
        </View>

        {/* Map placeholder */}
        <View style={s.map}><Text style={s.mapText}>Map</Text></View>

        {/* Available stocks (horizontal list) */}
        <SectionHeader title="Available Stocks" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hList}>
          {STOCKS.map(st => (
            <View key={st.id} style={s.stockCard}>
              <View style={[s.stockImage, { backgroundColor: st.color }]} />
              <View style={s.stockRow}>
                <Text style={s.stockName}>{st.name}</Text>
                <View style={s.tag}><Text style={s.tagText}>▲ {st.tag}</Text></View>
              </View>
              <Text style={s.stockInfo}>{st.info}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Active investments */}
        <SectionHeader title="Active investments" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hList}>
          {ACTIVE.map(a => (
            <View key={a.id} style={s.stockCard}>
              <View style={[s.stockImage, { backgroundColor: a.color }]} />
              <View style={s.activeLine} />
            </View>
          ))}
        </ScrollView>
      </ScrollView>

      {/* FIXED FOOTER */}
      <View style={s.footer}>
        {TABS.map((t, i) => (
          <View key={t} style={s.tab}>
            <Text style={[s.tabIcon, i === 2 && s.tabActive]}>{['▦', 'ϟ', '▲', '▤'][i]}</Text>
            <Text style={[s.tabLabel, i === 2 && s.tabActive]}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, flexDirection: 'column', backgroundColor: C.bg },

  header: { height: 56, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 16 },
  headerIcon: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: C.text, justifyContent: 'center', alignItems: 'center' },
  headerIconText: { color: C.text, fontWeight: '700' },

  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 16, paddingBottom: 24 },

  totalCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.green, borderRadius: 14, padding: 14 },
  totalLeft: { flex: 1, alignItems: 'flex-start' },
  increaseChip: { backgroundColor: '#2E4F43', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginBottom: 10 },
  increaseText: { color: C.greenText, fontSize: 10 },
  totalLabel: { color: C.muted, fontSize: 12 },
  totalValue: { color: C.text, fontSize: 20, fontWeight: '700', marginTop: 2 },
  totalArt: { width: 72, height: 72, justifyContent: 'center', alignItems: 'center' },
  totalArtText: { fontSize: 44 },

  map: { height: 190, marginTop: 14, borderRadius: 14, backgroundColor: '#1A2420', justifyContent: 'center', alignItems: 'center' },
  mapText: { color: C.muted },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 10 },
  sectionTitle: { color: C.text, fontSize: 16 },
  seeAll: { backgroundColor: C.chip, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 5 },
  seeAllText: { color: C.text, fontSize: 13 },

  hList: { gap: 12 },
  stockCard: { width: 180, backgroundColor: C.card, borderRadius: 14, padding: 8 },
  stockImage: { height: 150, borderRadius: 10 },
  stockRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  stockName: { color: C.text, fontSize: 16, fontWeight: '500' },
  tag: { backgroundColor: C.chip, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  tagText: { color: C.muted, fontSize: 10 },
  stockInfo: { color: C.muted, fontSize: 12, marginTop: 6, marginBottom: 4 },
  activeLine: { height: 40 },

  footer: { height: 72, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: C.bg, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#2A2D30' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { color: C.muted, fontSize: 20 },
  tabLabel: { color: C.muted, fontSize: 12, marginTop: 4 },
  tabActive: { color: C.text },
});
