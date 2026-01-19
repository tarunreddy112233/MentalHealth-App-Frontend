// organisms/DeleteMedicationModal.tsx
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteMedicationModal({ visible, onCancel, onConfirm }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Text style={styles.title}>Are you sure you want to delete this medication?</Text>

          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={onCancel}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.btn, styles.delete]} onPress={onConfirm}>
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalBox: {
    backgroundColor: '#fff', width: '80%', padding: 20,
    borderRadius: 12, alignItems: 'center'
  },
  title: { fontSize: 16, fontWeight: '600', textAlign: 'center', marginBottom: 20 },
  row: { flexDirection: 'row', width: '100%' },
  btn: {
    flex: 1, padding: 12, marginHorizontal: 6,
    borderRadius: 8, alignItems: 'center'
  },
  cancel: { backgroundColor: '#6b7280' },
  delete: { backgroundColor: '#dc2626' },
  btnText: { color: '#fff', fontWeight: '600' }
});
