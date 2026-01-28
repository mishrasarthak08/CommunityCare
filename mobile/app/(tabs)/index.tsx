import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, StatusBar, Modal, TouchableWithoutFeedback } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '../../src/store/themeStore';

export default function Dashboard() {
  const [isQuickActionsVisible, setIsQuickActionsVisible] = useState(false);
  const router = useRouter();
  const { colors, isDark } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Home</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Today Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {/* Medication Card */}
              <View style={styles.card}>
                <View style={[styles.cardHeader, { marginBottom: 12 }]}>
                  <View style={styles.cardInfo}>
                    <View style={[styles.iconBox, { backgroundColor: colors.iconBg }]}>
                      <MaterialIcons name="medication" size={20} color={colors.primary} />
                    </View>
                    <View>
                      <Text style={styles.cardTag}>REMINDER • 10:00 AM</Text>
                      <Text style={styles.cardTitle}>Sita Sharma</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.medicationName}>Metformin 500 mg</Text>
                  <Text style={styles.medicationInstruction}>Take with food</Text>
                </View>
                <View style={styles.cardActions}>
                  <TouchableOpacity style={styles.actionButtonOutline}>
                    <Text style={styles.actionButtonTextOutline}>SNOOZE</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButtonFilled}>
                    <Text style={styles.actionButtonTextFilled}>MARK AS TAKEN</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Appointment Card */}
              <View style={[styles.card, styles.cardOverflowHidden]}>
                <View style={styles.purpleBar} />
                <View style={[styles.cardHeader, { marginBottom: 12 }]}>
                  <View style={styles.cardInfo}>
                    <View style={[styles.iconBox, { backgroundColor: colors.iconBg }]}>
                      <MaterialIcons name="calendar-month" size={20} color="#9333EA" />
                    </View>
                    <View>
                      <Text style={styles.cardTag}>APPOINTMENT • 11:30 AM</Text>
                      <Text style={styles.cardTitle}>Rahul Verma</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.cardBody}>
                  <Text style={styles.medicationName}>Monthly Checkup</Text>
                  <Text style={styles.medicationInstruction}>Dr. Anjali Gupta • Clinic 3</Text>
                </View>
                <TouchableOpacity style={styles.viewDetailsRow}>
                  <Text style={styles.viewDetailsText}>View Details</Text>
                  <MaterialIcons name="arrow-forward" size={14} color="#9333EA" />
                </TouchableOpacity>
              </View>

              {/* No More Items Card */}
              <View style={styles.emptyCard}>
                <MaterialIcons name="event-busy" size={24} color={colors.textSub} />
                <Text style={styles.emptyCardText}>No more items for today</Text>
              </View>
            </ScrollView>
          </View>

          {/* Patients Section */}
          <View style={[styles.section, { paddingRight: 16 }]}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Patients needing attention</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.patientList}>
              {/* Patient 1 */}
              <View style={styles.patientCard}>
                <View style={styles.avatarContainer}>
                  <Image source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVUG8rH8-dl2wKaZ-PyrTEcOYT02Wq1CryB8uZpkb9xDLFTNqWTgiQt7terua2sRQyOSKE8lbJeL1xTDxxgdde7ZIfsX4kQDqvRMd6_AzlUUILwa3prEoLf7bkHS3u21wKtbUpsBY9A5w8kgxPdEPbIiQ_D1tg8kXT1U84eM-ydthakX8gaSsV0zo2xEMj_isTVowqx2BdSXRxzE7T4pPIQzWEXoAWvhumeTL6HD5eI17Rb550R1k_KoB45dZpmqtgU9SVWmQs1pc" }} style={styles.avatar} />
                  <View style={[styles.statusIndicator, { backgroundColor: '#EF4444' }]} />
                </View>
                <View style={styles.patientInfo}>
                  <View style={styles.patientHeader}>
                    <Text style={styles.patientName}>Arjun Singh</Text>
                    <Text style={styles.timeAgo}>2m ago</Text>
                  </View>
                  <View style={styles.tagsContainer}>
                    <View style={[styles.tag, { backgroundColor: '#FEF2F2' }]}>
                      <Text style={[styles.tagText, { color: '#B91C1C' }]}>Medication due</Text>
                    </View>
                    <View style={[styles.tag, { backgroundColor: colors.iconBg }]}>
                      <Text style={[styles.tagText, { color: colors.primary }]}>Diabetes T2</Text>
                    </View>
                  </View>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
              </View>
            </View>
          </View>
        </ScrollView>

        {/* FAB */}
        <TouchableOpacity style={styles.fab} onPress={() => setIsQuickActionsVisible(true)}>
          <MaterialIcons name="add" size={32} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Quick Actions Modal */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={isQuickActionsVisible}
          onRequestClose={() => setIsQuickActionsVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback onPress={() => setIsQuickActionsVisible(false)}>
              <View style={styles.modalBackground} />
            </TouchableWithoutFeedback>

            <View style={styles.bottomSheet}>
              <View style={styles.dragHandleContainer}>
                <View style={styles.dragHandle} />
              </View>

              <Text style={styles.bottomSheetTitle}>Quick Actions</Text>

              <View style={styles.actionList}>
                {/* New Patient */}
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => {
                    setIsQuickActionsVisible(false);
                    router.push('/patient/create');
                  }}
                >
                  <View style={[styles.actionIcon, { backgroundColor: '#EFF6FF' }]}>
                    <MaterialIcons name="person-add" size={24} color="#2563EB" />
                  </View>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>New Patient</Text>
                    <Text style={styles.actionSubtitle}>Register a new patient to the system</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
                </TouchableOpacity>

                {/* New Appointment */}
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => {
                    setIsQuickActionsVisible(false);
                    router.push('/appointment-edit');
                  }}
                >
                  <View style={[styles.actionIcon, { backgroundColor: '#FAF5FF' }]}>
                    <MaterialIcons name="event" size={24} color="#9333EA" />
                  </View>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>New Appointment</Text>
                    <Text style={styles.actionSubtitle}>Schedule a visit or consultation</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
                </TouchableOpacity>

                {/* New Medication */}
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => {
                    setIsQuickActionsVisible(false);
                    router.push('/medication/create');
                  }}
                >
                  <View style={[styles.actionIcon, { backgroundColor: '#ECFDF5' }]}>
                    <MaterialIcons name="medication" size={24} color="#10B981" />
                  </View>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>New Medication</Text>
                    <Text style={styles.actionSubtitle}>Prescribe or update treatment</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
                </TouchableOpacity>

                {/* View Clinic Stock */}
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => {
                    setIsQuickActionsVisible(false);
                    router.push('/clinic-stock');
                  }}
                >
                  <View style={[styles.actionIcon, { backgroundColor: '#FFF7ED' }]}>
                    <MaterialIcons name="inventory" size={24} color="#F97316" />
                  </View>
                  <View style={styles.actionContent}>
                    <Text style={styles.actionTitle}>View Clinic Stock</Text>
                    <Text style={styles.actionSubtitle}>Check inventory status</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={colors.textSub} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.cancelButton} onPress={() => setIsQuickActionsVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.background,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textMain,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  section: {
    paddingLeft: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textMain,
    marginBottom: 12,
  },
  horizontalScrollContent: {
    paddingRight: 16,
    gap: 16,
  },
  card: {
    width: 300,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  cardOverflowHidden: {
    overflow: 'hidden',
    position: 'relative',
  },
  purpleBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#A855F7',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTag: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSub,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textMain,
  },
  cardBody: {
    marginBottom: 16,
  },
  medicationName: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textMain,
  },
  medicationInstruction: {
    fontSize: 14,
    color: colors.textSub,
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButtonOutline: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  actionButtonTextOutline: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSub,
  },
  actionButtonFilled: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  actionButtonTextFilled: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  viewDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9333EA',
    marginRight: 4,
  },
  emptyCard: {
    width: 150,
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  emptyCardText: {
    fontSize: 12,
    color: colors.textSub,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  patientList: {
    gap: 12,
  },
  patientCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.iconBg,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.card,
  },
  patientInfo: {
    flex: 1,
    marginLeft: 16,
  },
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textMain,
  },
  timeAgo: {
    fontSize: 12,
    color: colors.textSub,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 20,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bottomSheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  dragHandleContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  dragHandle: {
    width: 48,
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
  },
  bottomSheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textMain,
    marginBottom: 24,
    textAlign: 'center',
  },
  actionList: {
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textMain,
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.textSub,
    marginTop: 2,
  },
  cancelButton: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSub,
  },
});
