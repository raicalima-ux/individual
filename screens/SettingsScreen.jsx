import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Image,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import api from '../src/services/api';

export default function SettingsScreen({ navigation }) {

  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const [userData, setUserData] = useState({
    name: '',
    role: 'Operador de Estoque',
    email: '',
  });

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {

      const response = await api.post('/login', {
        email: 'lucas@empresa.com',
        password: '123456',
      });

      if (response.data.success) {
        setUserData(response.data.user);
      }

    } catch (error) {
      console.log(
        'Erro ao carregar dados do usuário:',
        error
      );
    }
  };

  const handleLogout = () => {

    Alert.alert(
      'Sair da Conta',
      'Deseja realmente sair da aplicação?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {

            navigation.reset({
              index: 0,
              routes: [
                {
                  name: 'Login',
                },
              ],
            });

          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.headerButton}
        >

          <Ionicons
            name="menu-outline"
            size={27}
            color="#1F2937"
          />

        </TouchableOpacity>


        <TouchableOpacity
          style={styles.headerButton}
        >

          <Ionicons
            name="settings-outline"
            size={23}
            color="#64748B"
          />

        </TouchableOpacity>

      </View>


      {/* =================================================
          PERFIL
      ================================================= */}

      <View style={styles.profileSection}>

        <View style={styles.avatarContainer}>

          <Image
            source={{
              uri:
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
            }}
            style={styles.avatar}
          />

        </View>


        <View style={styles.profileInfo}>

          {userData.name !== '' ? (

            <Text style={styles.userName}>
              {userData.name}
            </Text>

          ) : (

            <Text style={styles.userName}>
              Usuário
            </Text>

          )}


          <Text style={styles.userRole}>
            {userData.role}
          </Text>


          {userData.email !== '' && (

            <Text style={styles.userEmail}>
              {userData.email}
            </Text>

          )}

        </View>


        <TouchableOpacity
          style={styles.profileEdit}
        >

          <Ionicons
            name="create-outline"
            size={20}
            color="#64748B"
          />

        </TouchableOpacity>

      </View>


      {/* =================================================
          AÇÕES RÁPIDAS
      ================================================= */}

      <View style={styles.quickActions}>

        {/* TEMA */}

        <TouchableOpacity
          style={[
            styles.quickCard,
            styles.quickCardBlue,
          ]}
          activeOpacity={0.8}
        >

          <View style={styles.quickIcon}>

            <Ionicons
              name="moon-outline"
              size={28}
              color="#094F63"
            />

          </View>

          <Text style={styles.quickText}>
            Tema
          </Text>

        </TouchableOpacity>


        {/* ALERTAS */}

        <TouchableOpacity
          style={[
            styles.quickCard,
            styles.quickCardGreen,
          ]}
          activeOpacity={0.8}
        >

          <View style={styles.quickIcon}>

            <Ionicons
              name="notifications-outline"
              size={28}
              color="#0F766E"
            />

          </View>

          <Text style={styles.quickText}>
            Alertas
          </Text>

        </TouchableOpacity>


        {/* SEGURANÇA */}

        <TouchableOpacity
          style={[
            styles.quickCard,
            styles.quickCardPurple,
          ]}
          activeOpacity={0.8}
        >

          <View style={styles.quickIcon}>

            <Ionicons
              name="shield-checkmark-outline"
              size={28}
              color="#6366F1"
            />

          </View>

          <Text style={styles.quickText}>
            Segurança
          </Text>

        </TouchableOpacity>

      </View>


      {/* =================================================
          CARD DE OPÇÕES
      ================================================= */}

      <View style={styles.optionsCard}>

        {/* =================================================
            MODO ESCURO
        ================================================= */}

        <View style={styles.optionRow}>

          <View style={styles.optionIconBlue}>

            <Ionicons
              name="moon-outline"
              size={23}
              color="#094F63"
            />

          </View>


          <View style={styles.optionContent}>

            <Text style={styles.optionTitle}>
              Modo Escuro
            </Text>

            <Text style={styles.optionSubtitle}>
              Tema visual do aplicativo
            </Text>

          </View>


          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{
              false: '#D1D5DB',
              true: '#9BC5D0',
            }}
            thumbColor={
              darkMode
                ? '#094F63'
                : '#FFFFFF'
            }
          />

        </View>


        <View style={styles.divider} />


        {/* =================================================
            NOTIFICAÇÕES
        ================================================= */}

        <View style={styles.optionRow}>

          <View style={styles.optionIconGreen}>

            <Ionicons
              name="notifications-outline"
              size={23}
              color="#0F766E"
            />

          </View>


          <View style={styles.optionContent}>

            <Text style={styles.optionTitle}>
              Notificações
            </Text>

            <Text style={styles.optionSubtitle}>
              Alertas do sistema
            </Text>

          </View>


          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{
              false: '#D1D5DB',
              true: '#9BCBC5',
            }}
            thumbColor={
              notifications
                ? '#0F766E'
                : '#FFFFFF'
            }
          />

        </View>


        <View style={styles.divider} />


        {/* =================================================
            ALTERAR SENHA
        ================================================= */}

        <TouchableOpacity
          style={styles.optionRow}
          activeOpacity={0.7}
        >

          <View style={styles.optionIconBlue}>

            <Ionicons
              name="lock-closed-outline"
              size={23}
              color="#094F63"
            />

          </View>


          <View style={styles.optionContent}>

            <Text style={styles.optionTitle}>
              Alterar Senha
            </Text>

            <Text style={styles.optionSubtitle}>
              Atualizar credenciais
            </Text>

          </View>


          <Ionicons
            name="chevron-forward"
            size={21}
            color="#94A3B8"
          />

        </TouchableOpacity>


        <View style={styles.divider} />


        {/* =================================================
            PRIVACIDADE
        ================================================= */}

        <TouchableOpacity
          style={styles.optionRow}
          activeOpacity={0.7}
        >

          <View style={styles.optionIconGreen}>

            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color="#0F766E"
            />

          </View>


          <View style={styles.optionContent}>

            <Text style={styles.optionTitle}>
              Privacidade
            </Text>

            <Text style={styles.optionSubtitle}>
              Configurações de acesso
            </Text>

          </View>


          <Ionicons
            name="chevron-forward"
            size={21}
            color="#94A3B8"
          />

        </TouchableOpacity>

      </View>


      {/* =================================================
          SAIR DA CONTA
      ================================================= */}

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.8}
      >

        <Ionicons
          name="log-out-outline"
          size={22}
          color="#DC2626"
        />

        <Text style={styles.logoutText}>
          Sair da Conta
        </Text>

      </TouchableOpacity>


      {/* =================================================
          ESPAÇO FINAL
      ================================================= */}

      <View style={styles.bottomSpace} />

    </ScrollView>
  );
}


/* ======================================================
   ESTILOS
====================================================== */

const styles = StyleSheet.create({

  /* ==================================================
     CONTAINER
  ================================================== */

  container: {
    flex: 1,

    backgroundColor: '#F8F9FC',
  },

  /*
    IMPORTANTE:
    flexGrow faz o conteúdo ocupar toda a altura
    disponível do ScrollView.
  */

  contentContainer: {
    flexGrow: 1,

    paddingHorizontal: 22,

    paddingTop: 15,

    paddingBottom: 25,

    justifyContent: 'space-between',
  },


  /* ==================================================
     HEADER
  ================================================== */

  header: {
    width: '100%',

    height: 55,

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  headerButton: {
    width: 42,

    height: 42,

    justifyContent: 'center',

    alignItems: 'center',
  },


  /* ==================================================
     PERFIL
  ================================================== */

  profileSection: {
    flexDirection: 'row',

    alignItems: 'center',

    position: 'relative',

    marginTop: 8,

    marginBottom: 30,
  },

  avatarContainer: {
    width: 82,

    height: 82,

    borderRadius: 41,

    padding: 3,

    backgroundColor: '#FFFFFF',

    shadowColor: '#000000',

    shadowOffset: {
      width: 0,

      height: 2,
    },

    shadowOpacity: 0.10,

    shadowRadius: 6,

    elevation: 3,
  },

  avatar: {
    width: '100%',

    height: '100%',

    borderRadius: 41,
  },

  profileInfo: {
    flex: 1,

    marginLeft: 15,

    justifyContent: 'center',
  },

  userName: {
    color: '#1F2937',

    fontSize: 19,

    fontWeight: '700',

    marginBottom: 4,
  },

  userRole: {
    color: '#64748B',

    fontSize: 12,

    fontWeight: '500',
  },

  userEmail: {
    color: '#A1A9B5',

    fontSize: 10,

    marginTop: 3,
  },

  profileEdit: {
    width: 42,

    height: 42,

    justifyContent: 'center',

    alignItems: 'center',
  },


  /* ==================================================
     AÇÕES RÁPIDAS
  ================================================== */

  quickActions: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    marginBottom: 30,
  },

  quickCard: {
    width: '31.5%',

    height: 120,

    borderRadius: 25,

    justifyContent: 'center',

    alignItems: 'center',

    paddingVertical: 10,
  },

  quickCardBlue: {
    backgroundColor: '#E7F0F7',
  },

  quickCardGreen: {
    backgroundColor: '#E8F4F1',
  },

  quickCardPurple: {
    backgroundColor: '#EDE9FE',
  },

  quickIcon: {
    width: 52,

    height: 52,

    borderRadius: 18,

    backgroundColor: 'rgba(255,255,255,0.75)',

    justifyContent: 'center',

    alignItems: 'center',

    marginBottom: 7,
  },

  quickText: {
    color: '#64748B',

    fontSize: 11,

    fontWeight: '600',

    textAlign: 'center',
  },


  /* ==================================================
     CARD DE OPÇÕES
  ================================================== */

  optionsCard: {
    backgroundColor: '#FFFFFF',

    borderRadius: 28,

    paddingHorizontal: 10,

    paddingVertical: 8,

    shadowColor: '#000000',

    shadowOffset: {
      width: 0,

      height: 4,
    },

    shadowOpacity: 0.07,

    shadowRadius: 13,

    elevation: 3,

    marginBottom: 28,
  },


  /* ==================================================
     LINHAS
  ================================================== */

  optionRow: {
    minHeight: 96,

    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 5,
  },

  optionContent: {
    flex: 1,

    marginLeft: 14,

    marginRight: 8,
  },

  optionTitle: {
    color: '#1F2937',

    fontSize: 15,

    fontWeight: '700',
  },

  optionSubtitle: {
    color: '#A1A9B5',

    fontSize: 10,

    marginTop: 4,
  },

  divider: {
    height: 1,

    backgroundColor: '#F1F3F5',

    marginHorizontal: 7,
  },


  /* ==================================================
     ÍCONES
  ================================================== */

  optionIconBlue: {
    width: 48,

    height: 48,

    borderRadius: 17,

    backgroundColor: '#E6F1F5',

    justifyContent: 'center',

    alignItems: 'center',
  },

  optionIconGreen: {
    width: 48,

    height: 48,

    borderRadius: 17,

    backgroundColor: '#E3F3F0',

    justifyContent: 'center',

    alignItems: 'center',
  },


  /* ==================================================
     SAIR
  ================================================== */

  logoutButton: {
    height: 62,

    borderRadius: 21,

    backgroundColor: '#FFF1F1',

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',

    gap: 8,

    borderWidth: 1,

    borderColor: '#FEE2E2',

    marginTop: 3,
  },

  logoutText: {
    color: '#DC2626',

    fontSize: 15,

    fontWeight: '700',
  },


  /* ==================================================
     ESPAÇO FINAL
  ================================================== */

  bottomSpace: {
    height: 5,
  },

});