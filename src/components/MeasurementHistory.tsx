import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Clockk from '../assets/Icons/Clockk.svg';
import RightArroww from '../assets/Icons/RightArroww.svg';





export interface MeasurementHistoryItem {
  id: string;
  date: string;
  description: string;
  isCurrent?: boolean;
}

export interface MeasurementHistoryProps {
  history?: MeasurementHistoryItem[];
  onViewAll?: () => void;
  onRecordPress?: (item: MeasurementHistoryItem) => void;
}

const MeasurementHistory: React.FC<MeasurementHistoryProps> = ({
  history = [],
  onViewAll,
  onRecordPress,
}) => {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.heading}>
          Measurement history
        </Text>

        <TouchableOpacity onPress={onViewAll} activeOpacity={0.7}>
          <Text style={styles.viewAll}>
            View all
          </Text>
        </TouchableOpacity>
      </View>

      {/* HISTORY CARD */}
      <View style={styles.historyCard}>
        {history.map((item, index) => {
          const isCurrent = item.isCurrent;

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.historyRow,
                index !== history.length - 1 && styles.rowBorder,
              ]}
              activeOpacity={isCurrent ? 1 : 0.7}
              disabled={isCurrent}
              onPress={() => onRecordPress?.(item)}
            >
              {/* CLOCK ICON */}
              <Clockk width={22} height={22} />

              {/* HISTORY DETAILS */}
              <View style={styles.historyInfo}>
                <Text style={styles.date}>
                  {item.date}
                </Text>

                <Text style={styles.description}>
                  {item.description}
                </Text>
              </View>

              {/* STATUS / ARROW */}
              {isCurrent ? (
                <View style={styles.currentBadge}>
                  <Text style={styles.currentText}>
                    Current
                  </Text>
                </View>
              ) : (
                <RightArroww width={20} height={20} />
              )}
            </TouchableOpacity>
          );
        })}

        {history.length === 0 && (
          <Text style={styles.emptyText}>
            No measurement history available.
          </Text>
        )}
      </View>

      {/* BOTTOM DESCRIPTION */}
      <Text style={styles.footerText}>
        Your tailor reviews these measurements before cutting. Re-scan whenever your fit changes.
      </Text>
    </View>
  );
};

export default MeasurementHistory;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  heading: {
    fontSize: 25,
    fontFamily: 'serif',
    color: '#25211F',
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    color: '#004D35',
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E1DB',
    borderRadius: 14,
    paddingHorizontal: 15,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAE5DE',
  },
  historyInfo: {
    flex: 1,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: '#25211F',
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: '#77736E',
  },
  currentBadge: {
    backgroundColor: '#EAF1EC',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  currentText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#004D35',
  },
  footerText: {
    fontSize: 13,
    lineHeight: 21,
    color: '#77736E',
    marginTop: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#77736E',
    paddingVertical: 20,
  },
});
