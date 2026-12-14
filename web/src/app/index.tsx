
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.logo}>
            <View style={styles.logoCircle}>
              <View style={styles.logoInner} />
            </View>

            <View>
              <Text style={styles.logoTitle}>DIATINF</Text>
              <Text style={styles.logoSubtitle}>IFRN • CNAT</Text>
            </View>
          </View>

          <Text style={styles.headerTag}>INFOWEB</Text>
        </View>

        {/* Apresentação */}
        <View style={styles.hero}>
          <Text style={styles.welcome}>BEM-VINDA!</Text>

          <Text style={styles.name}>
            Maria Paula{"\n"}
            Félix dos Santos Cunha
          </Text>

          <View style={styles.line} />

          <Text style={styles.description}>
            Estudante de Informática para Internet
          </Text>

          <Text style={styles.description}>
            Programação Orientada a Serviços • 2026
          </Text>
        </View>

        {/* Sobre */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>SOBRE MIM</Text>

          <Text style={styles.cardTitle}>
            Olá, seja bem-vindo!
          </Text>

          <Text style={styles.cardText}>
            Este aplicativo foi desenvolvido como atividade
            avaliativa da disciplina de Programação Orientada
            a Serviços, utilizando React Native e Expo.
          </Text>
        </View>

        {/* Tecnologias */}
        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>01</Text>
            <Text style={styles.infoTitle}>React Native</Text>
            <Text style={styles.infoText}>
              Desenvolvimento mobile
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>02</Text>
            <Text style={styles.infoTitle}>Expo</Text>
            <Text style={styles.infoText}>
              Aplicação multiplataforma
            </Text>
          </View>
        </View>

        {/* Rodapé */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            IFRN • CAMPUS NATAL CENTRAL
          </Text>

          <Text style={styles.footerText}>
            DIATINF | INFOWEB
          </Text>

          <Text style={styles.footerText}>
            2026
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F6F5',
  },

  container: {
    flexGrow: 1,
    padding: 24,
    maxWidth: 750,
    width: '100%',
    alignSelf: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#DCE5E3',
  },

  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#007C78',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoInner: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  logoTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#00383F',
  },

  logoSubtitle: {
    fontSize: 11,
    color: '#657B7B',
  },

  headerTag: {
    color: '#007C78',
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  hero: {
    backgroundColor: '#00383F',
    borderRadius: 22,
    padding: 30,
    marginTop: 30,
    marginBottom: 22,
  },

  welcome: {
    color: '#79D6C5',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 15,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    lineHeight: 38,
  },

  line: {
    width: 55,
    height: 4,
    backgroundColor: '#79D6C5',
    marginVertical: 20,
    borderRadius: 5,
  },

  description: {
    color: '#D5E6E3',
    fontSize: 14,
    marginTop: 5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 18,
    marginBottom: 18,
  },

  cardLabel: {
    color: '#008C83',
    fontWeight: 'bold',
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 21,
    color: '#00383F',
    fontWeight: 'bold',
    marginBottom: 12,
  },

  cardText: {
    color: '#637474',
    fontSize: 14,
    lineHeight: 23,
  },

  infoRow: {
    flexDirection: 'row',
    gap: 12,
  },

  infoCard: {
    flex: 1,
    backgroundColor: '#E2EFEC',
    padding: 17,
    borderRadius: 16,
  },

  infoNumber: {
    color: '#008C83',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoTitle: {
    color: '#00383F',
    fontSize: 15,
    fontWeight: 'bold',
  },

  infoText: {
    color: '#657B7B',
    fontSize: 12,
    marginTop: 5,
  },

  footer: {
    alignItems: 'center',
    marginTop: 35,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#DCE5E3',
  },

  footerTitle: {
    color: '#00383F',
    fontSize: 11,
    fontWeight: 'bold',
  },

  footerText: {
    color: '#718381',
    fontSize: 12,
    marginTop: 6,
  },
});
