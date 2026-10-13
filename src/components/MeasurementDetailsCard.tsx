import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import ScanTag1 from '../assets/Icons/ScanTag1.svg';

export interface ProfileMeasurements {
  bust?: number;
  waist?: number;
  hips?: number;
  shoulder?: number;
  sleeve?: number;
  inseam?: number;
  [key: string]: number | undefined;
}

export interface SavedProfile {
  id: string;
  name: string;
  fullName?: string;
  relation: string;
  initial: string;
  height?: number;
  lastScanned?: string;
  measurements?: ProfileMeasurements;
}

export interface MeasurementDetailsCardProps {
  profile?: SavedProfile | null;
  onEdit?: (profile: SavedProfile) => void;
  onRescan?: (profile: SavedProfile) => void;
}

const MeasurementDetailsCard: React.FC<MeasurementDetailsCardProps> = ({
  profile,
  onEdit,
  onRescan,
}) => {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  if (!profile) return null;

  const measurements = profile.measurements || {};

  const measurementFields = [
    { key: 'bust', label: 'Bust / chest' },
    { key: 'waist', label: 'Waist' },
    { key: 'hips', label: 'Hips' },
    { key: 'shoulder', label: 'Shoulder width' },
    { key: 'sleeve', label: 'Sleeve length' },
    { key: 'inseam', label: 'Inseam' },
  ];

  const formatValue = (value?: number) => {
    if (value == null) return '—';

    if (unit === 'in') {
      return `${(value / 2.54).toFixed(1)} in`;
    }

    return `${value} cm`;
  };

  return (
    <View style={styles.card}>
      {/* PROFILE HEADER */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile.initial || profile.name?.charAt(0)}
          </Text>
        </View>

        <View>
          <Text style={styles.name}>
            {profile.fullName || profile.name}
          </Text>

          <Text style={styles.subtitle}>
            {profile.relation}
            {profile.height ? ` · Height ${profile.height} cm` : ''}
          </Text>
        </View>
      </View>

      {/* MEASUREMENT UNITS */}
      <View style={styles.unitRow}>
        <Text style={styles.unitLabel}>
          Measurement units
        </Text>

        <View style={styles.unitContainer}>
          <TouchableOpacity
            style={[
              styles.unitButton,
              unit === 'cm' && styles.activeUnit,
            ]}
            onPress={() => setUnit('cm')}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.unitText,
              unit === 'cm' && styles.activeUnitText,
            ]}>
              cm
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.unitButton,
              unit === 'in' && styles.activeUnit,
            ]}
            onPress={() => setUnit('in')}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.unitText,
              unit === 'in' && styles.activeUnitText,
            ]}>
              in
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* MEASUREMENTS */}
      <View style={styles.measurementList}>
        {measurementFields.map((field) => (
          <View
            key={field.key}
            style={styles.measurementRow}
          >
            <Text style={styles.measurementLabel}>
              {field.label}
            </Text>

            <Text style={styles.measurementValue}>
              {formatValue(measurements[field.key])}
            </Text>
          </View>
        ))}
      </View>

      {/* SCAN INFO */}
      <View style={styles.scanRow}>
        <ScanTag1 width={18} height={18} />
        <Text style={styles.scanText}>
          Body scan · Updated {profile.lastScanned || 'Not scanned'}
        </Text>
      </View>

      {/* BOTTOM BUTTONS */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => profile && onEdit?.(profile)}
          activeOpacity={0.7}
        >
          <Text style={styles.editText}>
            ✎  Edit
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.rescanButton}
          onPress={() => profile && onRescan?.(profile)}
          activeOpacity={0.7}
        >
          <Text style={styles.rescanText}>
            ⛶  Re-scan
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MeasurementDetailsCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EACB98',
    borderRadius: 15,
    padding: 16,
    marginTop: 24,
    marginBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#004D35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 25,
    fontFamily: 'serif',
    color: '#FFFFFF',
  },
  name: {
    fontSize: 23,
    fontFamily: 'serif',
    color: '#25211F',
  },
  subtitle: {
    fontSize: 12,
    color: '#77736E',
    marginTop: 4,
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  unitLabel: {
    fontSize: 12,
    color: '#77736E',
  },
  unitContainer: {
    flexDirection: 'row',
    backgroundColor: '#F4F1EA',
    padding: 3,
    borderRadius: 9,
  },
  unitButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 7,
  },
  activeUnit: {
    backgroundColor: '#103D30',
  },
  unitText: {
    fontSize: 12,
    color: '#77736E',
  },
  activeUnitText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  measurementList: {
    marginTop: 6,
  },
  measurementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EAE5DE',
  },
  measurementLabel: {
    fontSize: 13,
    color: '#77736E',
  },
  measurementValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#25211F',
  },
  scanRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
    marginBottom: 18,
  },
  scanText: {
    fontSize: 11,
    color: '#77736E',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#EACB98',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#004D35',
  },
  rescanButton: {
    flex: 1,
    height: 48,
    backgroundColor: '#103D30',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rescanText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
